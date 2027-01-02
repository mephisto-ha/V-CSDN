import test from 'node:test'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {start} from '../local/server.mjs'
import {readFileSync} from 'node:fs'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT||'playwright')
const read=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url)))
test('概念网络没有孤立分组，课程与概念路径覆盖整个课表',()=>{
 const {network,nodes,edges}=read('ai/network.json')
 const ids=read('web/core.json').d.content.terms.concat(network.extend).map(t=>t.id)
 function check(entries,want){
  const adj=new Map(want.map(x=>[x,new Set()]))
  assert.equal(want.length,adj.size)
  for(const [a,b] of entries){adj.get(a).add(b);adj.get(b).add(a)}
  const seen=new Set([want[0]])
  for(const a of seen)for(const b of adj.get(a))seen.add(b)
  assert.equal(seen.size,want.length)
 }
 assert.equal(ids.length,221);check(network.links.filter(x=>x[2]==='term'),ids)
 check([...network.links,...edges],[...ids,...nodes.map(t=>t.at)])
 assert.equal(new Set(network.links.map(([a,b])=>[a,b].sort().join('/'))).size,network.links.length)
})
test('原版画布、节点拖动、缩放、侧栏、教程叠层、邻域和旧图谱入口',async t=>{
 const site=await start();t.after(()=>site.stop())
 const browser=await chromium.launch({executablePath:process.env.VC_BROWSER||undefined});t.after(()=>browser.close())
 const p=await browser.newPage({viewport:{width:1366,height:890}}),err=[]
 p.on('pageerror',e=>err.push(e.message));p.setDefaultTimeout(8500)
 const go=async route=>{await p.goto(site.base+'/#'+route)}
 const snap=async name=>{if(process.env.SNAPSHOT)await p.screenshot({path:process.env.SNAPSHOT+'/'+name+'.png'})}
 const btn=name=>p.locator(".desk-main").getByRole('button',{name,exact:true})
 try{
  await go('graph')
  const canvas=p.locator('.graph94 .net canvas')
  await canvas.waitFor()
  assert.match(await canvas.getAttribute('aria-label'),/221 个点/)
  await p.waitForFunction(()=>document.querySelector('.net canvas')?.width>600)
  const pixel=await canvas.evaluate(c=>{
   const ctx=c.getContext('2d'),{width:w,height:h}=c,d=ctx.getImageData(0,0,w,h).data
   for(let j=20;j<h-60;j++)for(let i=20;i<w-30;i++){
    const k=4*(i+j*w);if(d[k+3]===255&&d[k+2]>180&&d[k]<65&&d[k-4*2+3]===255&&d[k+4*2+3]===255&&d[k+w*8+3]===255&&d[k-w*8+3]===255)return {x:i,y:j}
   }
  })
  assert.ok(pixel);await snap('graph94')
  await canvas.click({position:pixel})
  await p.locator('.chosen94').waitFor()
  const box=await canvas.boundingBox()
  await p.mouse.move(box.x+pixel.x,box.y+pixel.y);await p.mouse.down()
  await p.mouse.move(box.x+pixel.x+45,box.y+pixel.y+25,{steps:7});await p.mouse.up()
  await p.mouse.wheel(0,-86);await btn('放大').click();await btn('缩小').click();await btn('适应').click()
  await btn('全部').click();await btn('硬件').click()
  assert.doesNotMatch(await canvas.getAttribute('aria-label'),/221 个点/)
  await btn('硬件').click();await p.getByLabel('显示教程').check()
  assert.match(await canvas.getAttribute('aria-label'),/886 个点/)
  await p.getByLabel('查名词或课程').fill('eng.18')
  await p.locator('.found button').filter({hasText:'eng.18'}).first().click()
  await btn('只看选中的周围').click()
  const count=()=>canvas.getAttribute('aria-label').then(x=>+x.match(/(\d+) 个点/)[1])
  const two=await count()
  await p.getByRole('slider').press('ArrowLeft');assert.ok((await count())<two)
  await p.getByRole('slider').press('End');assert.ok((await count())>two)
  await p.getByRole('link',{name:'打开原课'}).click();await p.locator('.crumb93 a[href="#graph-eng.18"]').waitFor()
  await go('mind');await p.getByRole('heading',{name:'思维导图',exact:true}).waitFor()
  await go('atlas');await p.getByRole('heading',{name:'工程选型图',exact:true}).waitFor()
  await p.setViewportSize({width:390,height:844});await go('graph');await canvas.waitFor()
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2))
  await p.mouse.move(0,0);await snap('graph94-mobile')
  assert.deepEqual(err,[])
 }catch(e){console.error(p.url(),err);await snap('network-error');throw e}
})