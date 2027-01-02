import { need,now,id,rand,sha,str,log,json,atomic,guard,allow } from './http.js'
const day=86400000
const plans={user:{name:'个人',cents:1900,free:100,vip:3000},org:{name:'企业',cents:9900,free:300,vip:10000}}
function auth(who,admin=false){
 need(who.user&&who.via==='web',401,'请使用网页登录')
 if(admin)need(who.user.role==='admin',403,'仅限站点管理员')
 return who.user.id
}
async function targets(db,who){
 const uid=auth(who)
 const orgs=(await db.prepare("SELECT o.id,o.name,m.role FROM orgs o JOIN members m ON m.org_id=o.id WHERE m.user_id=?").bind(uid).all()).results
 return [{target:'user:'+uid,kind:'user',label:'个人知识库',manage:true},...orgs.map(o=>({target:'org:'+o.id,kind:'org',label:o.name,manage:o.role==='owner'}))]
}
async function pick(db,who,target){
 const t=need((await targets(db,who)).find(t=>t.target===target&&t.manage),403,'仅本人或企业所有者可办理')
 return t
}
const extend=(db,target,t)=>db.prepare('INSERT INTO subscriptions(target,until_ms,changed) VALUES(?,?,?) ON CONFLICT(target) DO UPDATE SET until_ms=MAX(until_ms,excluded.changed)+2592000000,changed=excluded.changed').bind(target,t+30*day,t)
const query=async(db,sql,...a)=>(await db.prepare(sql).bind(...a).all()).results
export const routes={
 'GET /api/billing':async({db,who,env})=>{
   const scopes=await targets(db,who), all=JSON.stringify(scopes.map(x=>x.target))
   const rows=await query(db,'SELECT b.target,COUNT(d.id) n FROM billspaces b LEFT JOIN docs d ON d.space_id=b.sid AND d.deleted IS NULL WHERE b.target IN (SELECT value FROM json_each(?)) GROUP BY b.target',all)
   const subs=await query(db,'SELECT * FROM subscriptions WHERE target IN (SELECT value FROM json_each(?))',all)
   const orders=await query(db,'SELECT id,target,label,cents,created,state,reviewed FROM orders WHERE buyer=? ORDER BY created DESC LIMIT 30',who.user.id)
   return json({qr:/^\/assets\/[a-zA-Z0-9_-]+\.(png|jpg|webp)$/.test(env.PAY_QR||'')?env.PAY_QR:'',orders,scopes:scopes.map(x=>{
     const plan=plans[x.kind],expires=subs.find(v=>v.target===x.target)?.until_ms||0
     return {...x,expires,used:rows.find(v=>v.target===x.target)?.n||0,limit:expires>now()?plan.vip:plan.free,...plan}
   })})
 },
 'POST /api/orders':async({db,who,data})=>{
   const x=await pick(db,who,data.target),o=id(),uid=who.user.id
   need(await allow(db,'order:'+uid,18,36e5),429,'请稍后再下单')
   await atomic(db,[db.prepare("INSERT INTO orders(id,buyer,target,label,cents,created,state) VALUES(?,?,?,?,?,?,'pending')").bind(o,uid,x.target,x.label,plans[x.kind].cents,now()),log(db,who,'申请扩容',o,x.target)],'此知识库已有待核对订单')
   return json({id:o})
 },
 'POST /api/orders/:id/cancel':async({db,who,p})=>{
   const uid=auth(who)
   await atomic(db,[guard(db,"SELECT 1 FROM orders WHERE id=? AND buyer=? AND state='pending'",p.id,uid),db.prepare("UPDATE orders SET state='cancelled',reviewed=? WHERE id=?").bind(now(),p.id),log(db,who,'取消订单',p.id)],'订单已处理或不属于当前账号')
   return json({ok:true})
 },
 'POST /api/redeem':async({db,who,data})=>{
   const x=await pick(db,who,data.target),t=now()
   need(await allow(db,'redeem:'+who.user.id,12,36e5),429,'尝试次数过多，请稍后再试')
   const key=await sha(str(data.code,'兑换码',80))
   await atomic(db,[guard(db,'SELECT 1 FROM vouchers WHERE digest=? AND kind=? AND expires>? AND used IS NULL AND revoked IS NULL',key,x.kind,t),
   db.prepare('UPDATE vouchers SET used=?,target=?,actor=? WHERE digest=?').bind(t,x.target,who.user.id,key),extend(db,x.target,t),log(db,who,'兑换扩容',x.target,'30 天')],'兑换码无效、已使用、过期或类型不匹配')
   return json({ok:true})
 },
 'GET /api/admin/business':async({db,who,q})=>{
   auth(who,true)
   const page=Math.max(0,Math.min(100000,Math.floor(+q.get('page')||0)))
   const stats=await db.prepare(`SELECT (SELECT COUNT(*) FROM users) users,(SELECT COUNT(*) FROM orgs) orgs,(SELECT COUNT(*) FROM docs WHERE deleted IS NULL AND version>0) docs,(SELECT COUNT(*) FROM subscriptions WHERE until_ms>?) active,(SELECT COUNT(*) FROM orders WHERE state='pending') pending,(SELECT COALESCE(SUM(cents),0) FROM orders WHERE state='posted') posted`).bind(now()).first()
   const orders=await query(db,"SELECT o.*,u.name buyerName FROM orders o LEFT JOIN users u ON u.id=o.buyer ORDER BY (state='pending') DESC,o.created DESC LIMIT 31 OFFSET ?",page*30)
   const codes=await query(db,"SELECT id,kind,issued,expires,used,target,revoked FROM vouchers ORDER BY issued DESC,rowid DESC LIMIT 31 OFFSET ?",page*30)
   return json({stats,orders:orders.slice(0,30),codes:codes.slice(0,30),more:orders.length>30||codes.length>30})
 },
 'POST /api/admin/orders/:id':async({db,who,p,data})=>{
   const uid=auth(who,true),t=now(),ok=data.action==='confirm'
   need(ok||data.action==='reject',400,'请选择明确操作')
   const order=need(await db.prepare("SELECT * FROM orders WHERE id=? AND state='pending'").bind(p.id).first(),409,'订单已处理')
   const ref=ok?str(data.ref,'对账流水号',80,4):null
   if(ok){
     need(uid!==order.buyer,403,'不能确认自己的订单')
     need(data.cents===order.cents,400,'核对金额不一致')
     await pick(db,{via:'web',user:{id:order.buyer}},order.target)
   }
   await atomic(db,[guard(db,"SELECT 1 FROM orders WHERE id=? AND state='pending'",p.id),
   db.prepare('UPDATE orders SET state=?,ref=?,reviewer=?,reviewed=? WHERE id=?').bind(ok?'posted':'rejected',ref,uid,t,p.id),
   ...(ok?[extend(db,order.target,t)]:[]),log(db,who,ok?'人工对账通过':'退回订单',p.id,order.target)],'订单已经处理或流水号重复')
   return json({ok:true})
 },
 'POST /api/admin/vouchers':async({db,who,data})=>{
   const uid=auth(who,true),kind=data.kind,count=data.count
   need(['user','org'].includes(kind)&&Number.isInteger(count)&&count>0&&count<=20,400,'每次可生成 1 至 20 个同类型兑换码')
   const codes=[],list=[],t=now()
   for(let i=0;i<count;i++){
     const serial=id(),raw='VC-'+rand(18)
     list.push(db.prepare('INSERT INTO vouchers(id,digest,kind,issued,expires,issuer) VALUES(?,?,?,?,?,?)').bind(serial,await sha(raw),kind,t,t+90*day,uid))
     codes.push({id:serial,code:raw})
   }
   await db.batch([...list,log(db,who,'生成兑换码',kind,String(count))])
   return json({codes})
 },
 'POST /api/admin/vouchers/:id/revoke':async({db,who,p})=>{
   auth(who,true)
   await atomic(db,[guard(db,'SELECT 1 FROM vouchers WHERE id=? AND used IS NULL AND revoked IS NULL',p.id),db.prepare('UPDATE vouchers SET revoked=? WHERE id=?').bind(now(),p.id),log(db,who,'撤销兑换码',p.id)],'已兑换或已撤销')
   return json({ok:true})
 }
}