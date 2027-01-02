#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {network} from '../cloud/src/relations.mjs'
const [cmd,...argv]=process.argv.slice(2)
const args=argv.filter(a=>!a.startsWith('--')),opt=k=>argv.find(s=>s.startsWith('--'+k+'='))?.slice(k.length+3)
const base=new URL(process.env.VC_URL||'http://127.0.0.1:8787')
const token=process.env.VC_TOKEN,root=path.resolve(import.meta.dirname,'..')
const print=x=>console.log(JSON.stringify(x,null,argv.includes('--pretty')?2:0))
async function api(route,body,method){
 if(!token)throw Error('请以环境变量 VC_TOKEN 提供知识库令牌')
 if(base.protocol!=='https:'&&!(base.protocol==='http:'&&['localhost','127.0.0.1','[::1]'].includes(base.hostname)))throw Error('远程服务必须使用 HTTPS')
 const r=await fetch(new URL('/api/'+route,base),{method:method||(body?'POST':'GET'),redirect:'error',signal:AbortSignal.timeout(30000),headers:{authorization:'Bearer '+token,'content-type':'application/json'},body:body&&JSON.stringify(body)})
 const data=await r.json();if(!r.ok)throw Error(r.status+' '+data.error)
 return data
}
function vault(dir){
 const home=fs.realpathSync(dir),skip=new Set(['node_modules','dist','build','vendor','private','secrets'])
 const docs=[]
 function walk(dir){
  for(const f of fs.readdirSync(dir,{withFileTypes:true})){
   if(f.name.startsWith('.')||skip.has(f.name.toLowerCase())||f.isSymbolicLink())continue
   const file=path.join(dir,f.name)
   if(f.isDirectory()){walk(file);continue}
   if(!f.isFile()||!f.name.toLowerCase().endsWith('.md'))continue
   const id=path.relative(home,file).split(path.sep).join('/')
   if(fs.statSync(file).size>400000)throw Error(id+' 文件过大，请先拆分')
   const body=fs.readFileSync(file,'utf8').trim()
   if(!body)continue
   const title=(body.match(/^#\s+(.+)/m)?.[1]||f.name.slice(0,-3)).trim()
   if(body.length>100000||title.length>120||id.length>400)throw Error('文档超长，请先拆分 '+id)
   docs.push({id,title,body,path:id})
  }
 }
 walk(home)
 return docs
}
function gitRevision(dir,file){
 try{
  const rev=execFileSync('git',['--no-optional-locks','-C',dir,'log','-1','--format=%H','--',file],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim()
  const dirty=execFileSync('git',['--no-optional-locks','-C',dir,'status','--porcelain','--',file],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim()
  return dirty?'working-tree':rev||'untracked'
 }catch{return 'local'}
}
async function main(){
 const [a,b]=args,space=opt('space')
 if(cmd==='lookup'||cmd==='related'||cmd==='evidence'){
  const {nodes,edges}=JSON.parse(fs.readFileSync(path.join(root,'ai/network.json'),'utf8'))
  const node=nodes.find(x=>x.at===a||x.id===a)
  if(cmd==='lookup'){
   const needle=String(a||'').toLowerCase().trim()
   if(!needle)throw Error('请提供检索内容')
   const unique=new Set(),out=[]
   const {items}=JSON.parse(fs.readFileSync(path.join(root,'ai/index.json'),'utf8'))
   const pages=new Map(items.map(x=>[x.id,x.p]))
   for(const x of nodes){
    if(unique.has(x.id))continue;unique.add(x.id)
    const title=[x.title,x.topic,x.stack,x.question,x.at,...x.heads].join(' ').toLowerCase().includes(needle)
    const rows=fs.readFileSync(path.join(root,pages.get(x.id)),'utf8').split(/\r?\n/)
    const i=rows.findIndex(s=>s.toLowerCase().includes(needle))
    if(!title&&i<0)continue
    out.push({at:x.at,title:x.title,priority:title?1:0,path:pages.get(x.id),line:i<0?null:i+1,quote:i<0?null:rows[i].slice(0,420),refs:x.links})
   }
   return out.sort((a,b)=>b.priority-a.priority).slice(0,Math.max(1,Math.min(40,+opt('limit')||8)))
  }
  if(!node)throw Error('未找到课程')
  const near=edges.filter(([a,b])=>a===node.at||b===node.at)
  const rel=near.map(([a,b,type,label])=>{const x=nodes.find(x=>x.at===(a===node.at?b:a));return {at:x.at,title:x.title,type,label,direction:a===node.at?'out':'in'}})
  if(cmd==='related')return {at:node.at,relations:rel}
  return {course:node,relations:rel}
 }
 if(cmd==='courses'){
  const {items}=JSON.parse(fs.readFileSync(path.join(root,'ai/index.json'),'utf8'))
  const row=items.find(x=>x.id===a||x.at.includes(a))
  if(row)return {...row,markdown:fs.readFileSync(path.join(root,row.p),'utf8')}
  return items.filter(x=>[x.t,x.h,x.c].join(' ').toLowerCase().includes((a||'').toLowerCase())).slice(0,30)
 }
 if(cmd==='vault')return network(vault(a||'.'))
 if(cmd==='spaces')return api('spaces')
 if(cmd==='search'&&a)return api('search?'+new URLSearchParams({q:a,spaces:space||'',k:opt('limit')||'8'}))
 if(cmd==='graph'&&a)return api('graph?'+new URLSearchParams({space:a,page:opt('page')||'0',focus:opt('focus')||''}))
 if(cmd==='read'&&a){
  const x=await api('docs/'+encodeURIComponent(a)+(opt('version')?'?version='+encodeURIComponent(opt('version')):''))
  const start=Math.max(1,parseInt(opt('from'))||1),lines=x.view.body.split('\n'),end=Math.min(lines.length,parseInt(opt('to'))||lines.length)
  if(end<start)throw Error('行号超出范围')
  return {id:a,title:x.view.title,version:x.view.version,source:x.doc.source,from:start,to:end,text:lines.slice(start-1,end).join('\n')}
 }
 if(cmd==='propose'&&a&&b){
  const body=fs.readFileSync(b,'utf8')
  return api('docs',{space:a,title:opt('title')||path.parse(b).name,source:{path:path.basename(b)},body})
 }
 if(cmd==='sync'&&a&&b){
  const notes=vault(b),state=[],origin=opt('name')||path.basename(path.resolve(b))
  let page=0,r
  do{r=await api('docs?'+new URLSearchParams({space:a,page:page++}));state.push(...r.docs)}while(r.more)
  if(r.space.kind==='public')throw Error('同步只支持个人与企业库')
  const result=[]
  for(const n of notes){
   const source={name:origin,path:n.path,version:gitRevision(b,n.path)}
   const matches=state.filter(x=>x.source?.path===n.path&&x.source?.name===origin)
   const item={path:n.path,revision:source.version}
   const prev=matches[0]
   if(matches.length>1||prev?.pending){result.push({...item,status:matches.length>1?'ambiguous':'pending'});continue}
   if(prev){
    const doc=await api('docs/'+prev.id)
    if(doc.view.body===n.body&&doc.view.title===n.title){result.push({...item,status:'unchanged'});continue}
    if(doc.doc.last!==prev.last&&prev.last!==undefined)throw Error('同步时版本发生变化，请重试')
    item.last=doc.doc.last
   }
   const plan={...item,status:prev?'update':'create'}
   if(argv.includes('--apply')){
    try{const reply=await api(prev?'docs/'+prev.id:'docs',{space:a,title:n.title,source,body:n.body,last:item.last,note:'Git '+source.version},prev?'PUT':'POST')
     plan.status='submitted';plan.id=reply.id||prev?.id}
    catch(e){plan.status='failed';plan.error=e.message;process.exitCode=1}
   }
   result.push(plan)
  }
  return {dryRun:!argv.includes('--apply'),vault:origin,documents:result}
 }
 if(cmd&&cmd!=='help')throw Error('命令或参数不完整，请执行 help')
 return {usage:['lookup <正文或文件名> [--limit=8]','related <课号>','evidence <课号>','courses [课号或关键词]','vault <Obsidian目录>','spaces','search <查询> [--space=ID]','read <ID> [--from=1 --to=40 --version=1]','graph <库ID> [--page=0]','propose <库ID> <文件.md>','sync <库ID> <目录> [--name=库名] [--apply]'],config:'VC_URL, VC_TOKEN',notes:'默认 JSON。vault 和 courses 无需联网。sync 默认预览，--apply 只提交草稿，不删除远端文件。'}
}
try{print(await main())}catch(e){print({error:e.message});process.exitCode=1}