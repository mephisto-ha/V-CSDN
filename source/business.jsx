import {api,useApi} from './api.js'
import {saveFile} from './store.js'

const React=window.React,{useState:S}=React
const cash=n=>'¥'+(n/100).toFixed(2),date=t=>new Date(t).toLocaleDateString('zh-CN')
const state={pending:'待对账',posted:'已开通',cancelled:'已取消',rejected:'已退回'}
function useTask(reload){
 const [msg,say]=S(''),[busy,set]=S(false)
 return {busy,msg,act:async(path,data,ok,done)=>{
   if(busy)return
   set(true);say('')
   try{const r=await api('POST',path,data);done?.(r);say(ok);reload()}catch(e){say(e.message)}finally{set(false)}
 }}
}
export function Billing({admin}){
 const r=useApi('billing'),[id,select]=S(''),[code,write]=S(''),{act,busy,msg}=useTask(r.reload),scope=r.data?.scopes.find(s=>s.target===id)||r.data?.scopes[0]
 if(!scope)return <p>{r.error||'正在读取额度…'}</p>
 const {label,target,expires,limit,used,cents,vip,free,manage}=scope,order=r.data.orders.find(o=>o.target===target&&o.state==='pending')
 return <section className="biz"><div className="bizhead"><h2>知识库容量</h2><select aria-label="计费对象" value={target} onChange={e=>{select(e.target.value);write('')}}>{r.data.scopes.map(s=><option key={s.target} value={s.target}>{s.label}</option>)}</select></div>
 <div className="bizhead"><b>{expires>Date.now()?'VIP · 到期 '+date(expires):'普通版'}</b><span>{used} / {limit} 篇 · 含待审稿</span></div>
 <progress value={Math.min(limit,used)} max={limit}/><p>普通版 {free} 篇，VIP {vip} 篇。{scope.kind==='org'?'企业下的各资料库共用额度。':''}到期超额后，已有文档仍可读、编辑和导出。课程和本机笔记不计入额度。</p>
 {manage?<><div className="bar9">{order?<><span>订单 {order.id} · {cash(order.cents)} · 等待人工核对</span><button className="btn" disabled={busy} onClick={()=>act('orders/'+order.id+'/cancel',{},'已取消')}>取消订单</button></>:<button className="btn" disabled={busy} onClick={()=>act('orders',{target},'已登记申请。未扣款。')}>申请 VIP · {cash(cents)} / 30 天</button>}
 <input aria-label="兑换码" placeholder="兑换码" value={code} onChange={e=>write(e.target.value)}/><button className="btn" disabled={busy||!code.trim()} onClick={()=>act('redeem',{target,code},'兑换成功，已增加 30 天',()=>write(''))}>兑换</button></div>
 {order&&(r.data.qr?<div><img width="160" src={r.data.qr} alt="商户收款码"/><p>请备注订单号，付款后等待管理员核对。</p></div>:<p className="biznotice">收款码尚未配置。当前只登记申请，请勿转账。可使用兑换码开通。</p>)}
 <p role="status">{msg}</p><details><summary>我的订单</summary>{r.data.orders.map(o=><p key={o.id}>{date(o.created)}　{o.label}　{o.id}　{cash(o.cents)}　{state[o.state]}</p>)}{!r.data.orders.length&&<p>没有订单。</p>}</details></>:<small>扩容和兑换由企业所有者办理。</small>}
 {admin&&<Dashboard reload={r.reload}/>}</section>
}
function Dashboard({reload}){
 const [page,set]=S(0),r=useApi('admin/business?page='+page),[kind,choose]=S('user'),[count,num]=S(1),[codes,show]=S([]),[active,pick]=S(''),[ref,change]=S(''),[amount,price]=S('')
 const {act,msg,busy}=useTask(()=>{r.reload();reload()}),v=r.data
 if(!v)return <p>{r.error||'正在读取运营数据…'}</p>
 const metrics=[['账号',v.stats.users],['企业',v.stats.orgs],['已发布文档',v.stats.docs],['有效 VIP',v.stats.active],['待核对',v.stats.pending],['已登记收款',cash(v.stats.posted)]]
 return <section className="bizadmin"><div className="bizhead"><h2>运营管理</h2><button className="btn" onClick={r.reload}>更新数据</button></div>
 <div className="bizstats">{metrics.map(([k,n])=><div key={k}><small>{k}</small><strong>{n}</strong></div>)}</div>
 <p className="mut9">收款只统计经人工确认的订单，兑换码不计入。核对时请填写外部账单的唯一流水号。</p>
 <h3>订单对账</h3>{!v.orders.length&&<p>暂无订单</p>}
 {v.orders.map(o=><div className="bizrow" key={o.id}><div><b>{o.buyerName||'已注销'} · {o.label}　{cash(o.cents)}</b><small>{o.id}　{date(o.created)}　{state[o.state]}　{o.ref}</small></div>
 {o.state==='pending'&&(active===o.id?<div className="bar9"><input aria-label="流水号" placeholder="实际收款流水号" value={ref} onChange={e=>change(e.target.value)}/><input aria-label="到账金额" placeholder="到账金额（元）" inputMode="decimal" value={amount} onChange={e=>price(e.target.value)}/><button className="btn main" disabled={busy||ref.trim().length<4||!/^\d+(\.\d{1,2})?$/.test(amount)} onClick={()=>act('admin/orders/'+o.id,{action:'confirm',cents:Math.round(Number(amount)*100),ref},'已核对并开通')}>确认已收款</button>
 <button className="btn" disabled={busy} onClick={()=>act('admin/orders/'+o.id,{action:'reject'},'已退回')}>退回申请</button></div>:<button className="btn" onClick={()=>{pick(o.id);price('');change('')}}>核对</button>)}</div>)}
 <p role="status">{msg}</p>
 <h3>兑换码</h3><p>90 天内有效。每码可兑换 30 天。原码只在生成后显示一次，离开前请下载保管。</p>
 <div className="bar9"><select aria-label="兑换类型" value={kind} onChange={e=>choose(e.target.value)}><option value="user">个人 VIP</option><option value="org">企业 VIP</option></select>
 <input aria-label="生成数量" type="number" min="1" max="20" value={count} onChange={e=>num(e.target.value)}/><button className="btn main" disabled={busy||codes.length>0} onClick={()=>act('admin/vouchers',{kind,count:+count},'已生成',x=>show(x.codes))}>生成兑换码</button></div>
 {codes.length>0&&<><pre>{codes.map(c=>c.code).join('\n')}</pre><button className="btn" onClick={()=>saveFile('VIP-codes.csv','id,code\n'+codes.map(c=>c.id+','+c.code).join('\n'),'text/csv')}>下载原码</button> <button className="btn" onClick={()=>show([])}>已保存，隐藏原码</button></>}
 {v.codes.map(c=><div className="bizrow" key={c.id}><div>{c.kind==='org'?'企业':'个人'} · {c.id}<small>到期 {date(c.expires)}　{c.used?'已兑换 '+c.target:c.revoked?'已撤销':c.expires<Date.now()?'已过期':'未使用'}</small></div>{!c.used&&!c.revoked&&c.expires>Date.now()&&<button className="btn" disabled={busy} onClick={()=>act('admin/vouchers/'+c.id+'/revoke',{},'已撤销')}>撤销</button>}</div>)}
 <div className="bar9"><button className="btn" disabled={!page} onClick={()=>set(page-1)}>上一页</button>第 {page+1} 页<button className="btn" disabled={!v.more} onClick={()=>set(page+1)}>下一页</button></div><Costs active={v.stats.active}/></section>
}
function Costs({active}){
 const fields=['个人付费数','企业付费数','美元汇率（元）','动态请求（万）','平均 CPU（毫秒）','D1 读行（百万）','D1 写行（百万）','D1 存储（GB）','模型、人工等月成本（元）','支付费率（%）']
 const [v,set]=S([10,1,7,100,5,500,2,1,500,1]),[a,b,fx,n,c,r,w,gb,f,k]=v.map(Number),extra=x=>Math.max(0,x)
 const usd=5+extra(n/100-10)*.3+extra(n*c/100-30)*.02+extra(r-25000)*.001+extra(w-50)+extra(gb-5)*.75
 const net=(19*a+99*b)*(1-k/100)-usd*fx-f
 return <details><summary>按月测算成本</summary><p>试算值可以改，不代表实际收入。当前有效 VIP {active} 个，含兑换用户。起始值假设有人按标价续费。</p><div className="bizstats">{fields.map((f,i)=><label key={i}>{f}<input type="number" value={v[i]} min="0" onChange={e=>set(v.map((x,j)=>i===j?e.target.value:x))}/></label>)}</div>
 {v.some(x=>x===''||+x<0)||fx<=0||k>=100||!Number.isInteger(a)||!Number.isInteger(b)?<p>请核对输入。</p>:<p>按 Workers Paid 和 D1 公开费率估算基础设施 ${usd.toFixed(2)} / 月。扣除列出的成本后余额 ¥{net.toFixed(2)}，还需 {Math.ceil(extra(-net)/(19*(1-k/100)))} 名个人付费用户才可覆盖本月缺口（假定用量不变）。{gb>10?'超过单库 10 GB，请另评估拆库。':''}</p>}
 <a href="https://developers.cloudflare.com/workers/platform/pricing/">Workers 定价</a>　<a href="https://developers.cloudflare.com/d1/platform/pricing/">D1 定价</a></details>
}
