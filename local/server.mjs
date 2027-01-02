// Local, single-machine runtime. Shares the Worker and migrations, never executes Wrangler.
import { isIP } from 'node:net'
import { DatabaseSync } from 'node:sqlite'
import { createServer } from 'node:http'
import { readFileSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { resolve, extname, sep, join } from 'node:path'
import { randomBytes } from 'node:crypto'
import { homedir } from 'node:os'
import { pathToFileURL } from 'node:url'
import worker from '../cloud/src/worker.js'
const root=resolve(import.meta.dirname,'..')
const staticSite=JSON.parse(readFileSync(new URL('../source/site.json',import.meta.url),'utf8')).static
export function database(path){
 const sql=new DatabaseSync(path)
 sql.exec('PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS local_migrations(name TEXT PRIMARY KEY)')
 for(const f of readdirSync(join(root,'cloud/migrations')).filter(x=>x.endsWith('.sql')).sort()){
  if(sql.prepare('SELECT 1 FROM local_migrations WHERE name=?').get(f))continue
  sql.exec('BEGIN IMMEDIATE')
  try{sql.exec(readFileSync(join(root,'cloud/migrations',f),'utf8'));sql.prepare('INSERT INTO local_migrations VALUES (?)').run(f);sql.exec('COMMIT')}
  catch(e){sql.exec('ROLLBACK');throw e}
 }
 const prepare=(query,args=[])=>{
   const run=()=>{
    const st=sql.prepare(query)
    const params=/\?\d/.test(query)?[Object.fromEntries(args.map((x,i)=>[String(i+1),x]))]:args
    if(st.columns().length)return {success:true,results:st.all(...params),meta:{}}
    const r=st.run(...params)
    return {success:true,results:[],meta:{changes:r.changes,last_row_id:r.lastInsertRowid}}
   }
   return {bind:(...args)=>prepare(query,args),run,all:run,first:(key)=>{const row=run().results[0];return (key?row?.[key]:row)??null}}
 }
 return {prepare,close:()=>sql.close(),batch(list){sql.exec('BEGIN IMMEDIATE');try{const a=list.map(x=>x.run());sql.exec('COMMIT');return a}catch(e){sql.exec('ROLLBACK');throw e}}}
}
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.md':'text/markdown','.txt':'text/plain','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.avif':'image/avif','.webp':'image/webp','.gif':'image/gif','.mp4':'video/mp4','.zip':'application/zip','.woff2':'font/woff2'}
function asset(req,root,publicOrigin){
 const uri=decodeURIComponent(new URL(req.url).pathname), rel=uri==='/'?'index.html':uri.slice(1)
 if(!/^(?:(web|ai|assets)\/|(?:index\.html|llms\.txt|offline\.html)$)/.test(rel)||rel.includes('..')||rel.includes('\\')||rel.includes(':'))return new Response('Not found',{status:404})
 const file=resolve(root,rel)
 if(!file.startsWith(root+sep)||!existsSync(file)||!statSync(file).isFile())return new Response('Not found',{status:404})
 const type=types[extname(file)]||'application/octet-stream'
 const h={'content-type':type+(/text|json|javascript/.test(type)?'; charset=utf-8':''),'x-content-type-options':'nosniff','cache-control':'no-cache','accept-ranges':'bytes'}
 let bytes=readFileSync(file)
 if(publicOrigin&&(rel==='llms.txt'||rel.startsWith('ai/')))bytes=Buffer.from(bytes.toString('utf8').replaceAll(staticSite,publicOrigin+'/').replaceAll('http://127.0.0.1:8787/',publicOrigin+'/'))
 const m=/^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range')||'')
 if(m){const a=+m[1],b=Math.min(m[2]?+m[2]:bytes.length-1,bytes.length-1);if(a>b)return new Response(null,{status:416});return new Response(bytes.subarray(a,b+1),{status:206,headers:{...h,'content-range':'bytes '+a+'-'+b+'/'+bytes.length}})}
 return new Response(bytes,{headers:h})
}
export async function start({port=0,path=':memory:',vars={},assets=root}={}){
 const pub=vars.PUBLIC_ORIGIN||''
 if(pub&&(new URL(pub).protocol!=='https:'||new URL(pub).origin!==pub))throw Error('公开地址应为 https://域名，不带路径或尾斜线。')
 const db=database(path)
 if(pub&&!db.prepare("SELECT 1 FROM users WHERE role='admin'").first()){db.close();throw Error('公开模式要求先在本机创建管理员。')}
 const env={...vars,REGISTER:vars.REGISTER||(pub?'closed':'open'),DB:db,ASSETS:{fetch:req=>asset(req,assets,pub)}}
 if(pub)env.SETUP_CODE=''

 const server=createServer(async(q,r)=>{
  try{
   if(!q.url.startsWith('/')||q.url.startsWith('//')){r.writeHead(400);return r.end()}
   const expected=pub?new URL(pub).host:'127.0.0.1:'+server.address().port
   if(q.headers.host!==expected||pub&&(q.headers['x-forwarded-proto']!=='https'||!isIP(q.headers['x-real-ip']||'')||(q.headers.origin&&q.headers.origin!==pub))){r.writeHead(403);return r.end()}
   let size=0;const buf=[]
   for await(const x of q){if((size+=x.length)>1600000){r.writeHead(413);return r.end()}buf.push(x)}
   const headers=new Headers(q.headers);headers.delete('cf-connecting-ip')
   if(pub)headers.set('cf-connecting-ip',q.headers['x-real-ip'])
   const req=new Request((pub||'http://'+q.headers.host)+q.url,{headers,method:q.method,body:buf.length?Buffer.concat(buf):undefined})
   const out=await worker.fetch(req,env)
   if(env.ONE_TIME_SETUP&&out.ok&&req.method==='POST'&&(q.url.split('?')[0]==='/api/register'||q.url.split('?')[0]==='/api/reset')&&db.prepare("SELECT 1 FROM users WHERE role='admin'").first())env.SETUP_CODE=''
   const responseHeaders=Object.fromEntries(out.headers)
   if(q.url.startsWith('/api/')||q.url.startsWith('/mcp'))responseHeaders['cache-control']='private, no-store'
   responseHeaders['x-content-type-options']='nosniff'
   responseHeaders['referrer-policy']='strict-origin-when-cross-origin'
   responseHeaders['x-frame-options']='SAMEORIGIN'
   r.writeHead(out.status,responseHeaders);r.end(Buffer.from(await out.arrayBuffer()))
  }catch(e){console.error(e.message);if(!r.headersSent)r.writeHead(500);r.end()}
 })
 await new Promise((ok,no)=>{server.once('error',no);server.listen(port,'127.0.0.1',ok)})
 return {base:'http://127.0.0.1:'+server.address().port,db,stop:async()=>{server.closeIdleConnections();await new Promise(ok=>server.close(ok));db.close()}}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const dir=resolve(process.env.VC_DATA||join(homedir(),'.v-csdn-business'))
 mkdirSync(dir,{recursive:true,mode:0o700})
 const setup=randomBytes(18).toString('base64url')
 const vars={SETUP_CODE:setup,ONE_TIME_SETUP:true}
 if(process.argv.includes('--proxy')){
  if(!process.env.VC_PUBLIC_ORIGIN)throw Error('请先设置 VC_PUBLIC_ORIGIN。')
  vars.PUBLIC_ORIGIN=process.env.VC_PUBLIC_ORIGIN
 }
 for(const k of ['REGISTER','AI_KEY','AI_MODEL','AI_BASE','AI_DAILY','PAY_QR'])if(process.env[k])vars[k]=process.env[k]
 const s=await start({port:Number(process.env.PORT||8787),path:join(dir,'site.sqlite'),vars})
 console.log('V-CSDN   '+s.base+'/    数据目录 '+dir)
 const needsSetup=!s.db.prepare("SELECT 1 FROM users WHERE role='admin'").first()
 if(needsSetup)console.log('首次创建管理员   '+s.base+'/#login-setup   本次初始化口令 '+setup)
 else if(process.argv.includes('--admin-reset'))console.log('请在无痕窗口访问 '+s.base+'/#login-lost   管理员重置口令 '+setup+'   改密后停止本次服务，再用 START.cmd 启动。')
 console.log(vars.PUBLIC_ORIGIN?'接受本机代理转发的请求 '+vars.PUBLIC_ORIGIN:'仅本机可访问。按 Ctrl+C 停止。')
 if(process.argv.includes('--open')&&process.platform==='win32'){
   const {spawn}=await import('node:child_process')
   const opener=spawn(join(process.env.SystemRoot||'C:/Windows','explorer.exe'),[s.base+(needsSetup?'/#login-setup':'/')],{stdio:'ignore',windowsHide:true})
   opener.on('error',()=>console.log('请手动打开上方本机地址。'))
   opener.unref()
 }
 process.on('SIGINT',async()=>{await s.stop();process.exit(0)})
}