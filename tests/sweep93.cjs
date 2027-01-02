const {chromium}=require(process.env.PLAYWRIGHT||'playwright'),fs=require('fs'),path=require('path'),serve=require('./serve.cjs')
const root=path.resolve(__dirname,'..'),lib=require('../ai/network.json')
;(async()=>{
 const srv=await serve(root,0),base='http://127.0.0.1:'+srv.address().port+'/V-CSDN/#',browser=await chromium.launch({executablePath:process.env.VC_BROWSER||undefined})
 const failed=[],audit=[],shot=process.env.SNAPSHOT
 try{
 const pages=await Promise.all([0,1,2,3].map(()=>browser.newPage({viewport:{width:1366,height:960}})))
 for(const p of pages){p.on('pageerror',e=>{if(failed.length<80)failed.push([p.url().split('#')[1],e.message.slice(0,140)])});p.setDefaultTimeout(4900)}
 const p=pages[0]
 for(let k of ['kb-curated','graph','now','learn','learn-hw','home','feed','art','plan','prompts','job','kb-private','kb-ai','kb-public','kb-org','sources','me','exam','x','oss','top','hw','design','login','lib','sim','l-art.4']){
  await p.goto(base+k);await p.waitForTimeout(k==='kb-curated'?850:290)
  let v=await p.evaluate(()=>({text:document.querySelector('main')?.innerText?.trim().slice(0,32),overflow:document.documentElement.scrollWidth>innerWidth+2}))
  console.log(k,v.text?.replace(/\n/g,' '),v.overflow)
  if(!v.text)failed.push([k,'empty'])
  if(shot&&['kb-curated','graph','now','learn','home','l-art.4'].includes(k))await p.screenshot({path:shot+'/r93-'+k+'.png'})
  if(!v.text)await p.reload()
 }
 if(!process.env.QUICK){
 let i=0
 await Promise.all(pages.map(async pg=>{
  while(i<lib.nodes.length){
   const r=lib.nodes[i++]
   try{
    await pg.goto(base+'l-'+r.at)
    await pg.locator('.crumb93 a[href="#graph-'+r.at+'"]').waitFor()
    const row=await pg.evaluate(()=>{let e=document.querySelector('.ls-m');return [e.innerText.trim().length,e.querySelectorAll('.deliver10').length,document.documentElement.scrollWidth-innerWidth,e.querySelector('.ls-n')?1:0]})
    if(row[0]<40||row[1]||!row[3])failed.push([r.at,row])
    audit.push([r.at,...row])
   }catch(e){failed.push([r.at,e.message.slice(0,92)]);await pg.reload()}
   if(failed.length>35)break
  }
 }))
 }
 if(shot)fs.writeFileSync(shot+'/sweep93.json',JSON.stringify({audit,failed}))
 console.log('read',audit.length,'failed',failed.length,'overflow',audit.filter(x=>x[3]>2).length,JSON.stringify(failed.slice(0,10)).slice(0,680))
 if(failed.length)process.exitCode=1
 }finally{await browser.close();srv.close()}
})().catch(e=>{console.log(e.message.slice(0,300));process.exitCode=1})