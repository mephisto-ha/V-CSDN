import { test } from 'node:test'
import assert from 'node:assert/strict'
import {start} from '../local/server.mjs'
import {client,key} from '../cloud/test/start.js'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
import {mkdtempSync,writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const post=(c,url,data={})=>c('POST','/api/'+url,data)
const get=(c,url)=>c('GET','/api/'+url)
async function setup(t){
 const s=await start({vars:{SETUP_CODE:'first'}});t.after(()=>s.stop())
 const [admin,buyer,other]=await Promise.all(['site','studio','visitor'].map(async(name,i)=>{
  const c=client(s.base);const r=await post(c,'register',{name,key:await key(name,'local test only'),setup:i===0?'first':''});assert.equal(r.s,200,JSON.stringify(r.d));return c
 }))
 const info=(await get(buyer,'billing')).d
 const target=info.scopes[0].target,space=(await get(buyer,'spaces')).d.spaces.find(s=>s.kind==='private').id
 return {admin,buyer,other,target,space,...s}
}
test('订单没有自动入账，确认需正确金额、管理员与唯一流水',async t=>{
 const {admin,buyer,target,other}=await setup(t)
 assert.equal((await get(other,'admin/business')).s,403)
 assert.equal((await post(other,'orders',{target})).s,403)
 const o=await post(buyer,'orders',{target,cents:1}),path='admin/orders/'+o.d.id
 assert.equal((await post(buyer,'orders',{target})).s,409)
 const data={ref:'local-A',action:'confirm',cents:1900}
 assert.equal((await post(buyer,path,data)).s,403)
 assert.equal((await post(admin,path,{...data,cents:1})).s,400)
 assert.equal((await post(admin,path,data)).s,200)
 assert.equal((await post(admin,path,data)).s,409)
 const o2=await post(buyer,'orders',{target})
 assert.equal((await post(admin,'admin/orders/'+o2.d.id,data)).s,409)
 assert.equal((await get(admin,'admin/business')).d.stats.posted,1900)
 assert.equal((await post(buyer,'orders/'+o2.d.id+'/cancel')).s,200)
})
test('个人限额、并发兑换、过期可读且可编辑，企业码独立',async t=>{
 const {db,admin,buyer,target,space}=await setup(t)
 const input={title:'稿件',body:'来源材料',space}
 const first=await post(buyer,'docs',input)
 for(let i=1;i<100;i++)db.prepare("INSERT INTO docs(id,space_id,title,created,updated) VALUES (?,?,?,1,1)").bind('doc'+i,space,'配额测试').run()
 assert.equal((await post(buyer,'docs',input)).s,409)
 const codes=(await post(admin,'admin/vouchers',{kind:'user',count:2})).d.codes
 const use=code=>post(buyer,'redeem',{target,code})
 assert.equal((await post(admin,'admin/vouchers/'+codes[1].id+'/revoke')).s,200)
 assert.equal((await use(codes[1].code)).s,409)
 assert.deepEqual((await Promise.all([use(codes[0].code),use(codes[0].code)])).map(x=>x.s).sort(),[200,409])
 assert.equal((await post(buyer,'docs',input)).s,200)
 db.prepare('UPDATE subscriptions SET until_ms=1').run()
 assert.equal((await get(buyer,'docs/'+first.d.id)).s,200)
 assert.equal((await buyer('PUT','/api/docs/'+first.d.id,{...input,last:1})).s,200)
 assert.equal((await post(buyer,'docs',input)).s,409)
 const org=await post(buyer,'orgs',{name:'企业项目'})
 const code=(await post(admin,'admin/vouchers',{kind:'org',count:1})).d.codes[0].code
 assert.equal((await use(code)).s,409)
 assert.equal((await post(buyer,'redeem',{target:'org:'+org.d.id,code})).s,200)
 assert.equal((await get(buyer,'billing')).d.scopes[1].limit,10000)
})
test('CLI Git 目录同步只提交草稿，审核后生成网络，跨账号与无关令牌不可读',async t=>{
 const {base,space,buyer,other}=await setup(t)
 const token=(await post(buyer,'tokens',{spaces:[space],name:'editor',draft:true})).d.token
 const dir=mkdtempSync(join(tmpdir(),'vctest-'))
 writeFileSync(join(dir,'A.md'),'# A\n[[B]] #归档')
 writeFileSync(join(dir,'B.md'),'# B\n交付计划 #归档')
 writeFileSync(join(dir,'.secret.md'),'hidden')
 const cli=async(...args)=>JSON.parse((await promisify(execFile)(process.execPath,['cli/vcsdn.mjs',...args],{env:{...process.env,VC_TOKEN:token,VC_URL:base}})).stdout)
 assert.equal((await cli('vault',dir)).edges.length,2)
 assert.equal((await cli('sync',space,dir)).dryRun,true)
 const result=await cli('sync',space,dir,'--apply')
 assert.equal(result.documents.length,2)
 assert.equal((await cli('graph',space)).nodes.length,0)
 for(const x of result.documents)assert.equal((await post(buyer,'docs/'+x.id+'/review',{approve:true,version:1})).s,200)
 assert.equal((await cli('graph',space)).edges.length,2)
 assert.equal((await cli('sync',space,dir)).documents[0].status,'unchanged')
 assert.equal((await get(other,'graph?space='+space)).s,404)
 const limited=client(base,(await post(buyer,'tokens',{spaces:['public'],name:'guest'})).d.token)
 assert.equal((await get(limited,'graph?space='+space)).s,404)
 assert.equal((await cli('search','交付计划')).hits.length,1)
 assert.equal((await cli('read',result.documents[0].id,'--from=1','--to=1')).to,1)
 writeFileSync(join(dir,'A.md'),'# A\n修订后')
 assert.equal((await cli('sync',space,dir,'--apply')).documents[0].status,'submitted')
 assert.equal((await cli('graph',space)).edges.length,2)
 assert.equal((await post(buyer,'docs/'+result.documents[0].id+'/review',{approve:true,version:2})).s,200)
 assert.equal((await cli('graph',space)).edges.length,0)
})
import {snapshot} from '../local/backup.mjs'
import {rmSync} from 'node:fs'
test('重开数据库与还原快照后管理员仍可登录，初始化口令不能再次改密',async t=>{
 const dir=mkdtempSync(join(tmpdir(),'vcdb-')),path=join(dir,'site.sqlite')
 t.after(()=>rmSync(dir,{recursive:true,force:true}))
 const site=await start({path,vars:{SETUP_CODE:'local-init',ONE_TIME_SETUP:true}})
 const name='operator',secret=await key(name,'only for local tests')
 let saved
 try{
  const user=client(site.base)
  assert.equal((await post(user,'register',{name,setup:'local-init',key:secret})).s,200)
  assert.notEqual((await post(client(site.base),'reset',{name,key:secret,code:'local-init'})).s,200)
  saved=await snapshot(dir)
 }finally{await site.stop()}
 for(const where of [path,saved]){
  const next=await start({path:where})
  try{
   const user=client(next.base)
   assert.equal((await get(user,'state')).d.hasAdmin,true)
   assert.equal((await post(user,'login',{name,key:secret})).s,200)
   assert.equal((await get(user,'admin/business')).d.stats.users,1)
  }finally{await next.stop()}
 }
})

import {request as send} from 'node:http'
test('发布前本机代理验收、管理员前置、关闭注册和 HTTPS 会话',async t=>{
 const dir=mkdtempSync(join(tmpdir(),'vcproxy-')),path=join(dir,'site.sqlite')
 const origin='https://courses.example.org',vars={PUBLIC_ORIGIN:origin}
 await assert.rejects(start({path,vars}),/管理员/)
 const prep=await start({path,vars:{SETUP_CODE:'bootstrap'}})
 const name='operator',k=await key(name,'test proxy account')
 try{assert.equal((await post(client(prep.base),'register',{name,setup:'bootstrap',key:k})).s,200)}finally{await prep.stop()}
 const s=await start({path,vars});t.after(async()=>{await s.stop();rmSync(dir,{recursive:true,force:true})})
 const request=(route,body,headers={})=>new Promise((ok,fail)=>{
  const r=send(s.base+route,{method:body?'POST':'GET',headers:{host:'courses.example.org','x-real-ip':'127.0.0.1','x-forwarded-proto':'https',origin,'content-type':'application/json',...headers}},res=>{
    let text='';res.setEncoding('utf8');res.on('data',d=>text+=d);res.on('end',()=>ok({status:res.statusCode,text,h:res.headers}))
  });r.on('error',fail);r.end(body&&JSON.stringify(body))
 })
 const st=await request('/api/state')
 assert.equal(st.status,200)
 assert.equal(JSON.parse(st.text).register,'closed')
 assert.equal(st.h['cache-control'],'private, no-store')
 assert.equal((await request('/api/state',null,{'x-forwarded-proto':'http'})).status,403)
 assert.equal((await request('/api/login',{name,key:k},{origin:'https://other.example.org'})).status,403)
 const result=await request('/api/login',{name,key:k})
 assert.equal(result.status,200)
 assert.match(result.h['set-cookie'][0],/; Secure/)
 assert.equal((await request('/source/guide.json')).status,404)
 const llms=await request('/llms.txt')
 assert.equal(llms.status,200)
 assert.ok(llms.text.includes(origin+'/#l-eng.18'))
 const course=await request('/ai/projects/eng.18.md')
 assert.equal(course.status,200)
 assert.ok(course.text.includes(origin+'/#l-eng.18'))
 assert.doesNotMatch(course.text,/mephisto-ha\.github\.io|127\.0\.0\.1:8787/)
})