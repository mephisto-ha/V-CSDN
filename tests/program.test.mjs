import test from 'node:test'
import assert from 'node:assert/strict'
import {start} from '../local/server.mjs'
import {createRequire} from 'node:module'
import {mkdirSync} from 'node:fs'
const require=createRequire(import.meta.url)
const {chromium}=require(process.env.PLAYWRIGHT||'playwright')
const paths=require('../source/pathways.json'),study=require('../source/design-research.json')
test('各方向课序、研究原文、项目原件和移动布局',async t=>{
 const site=await start()
 t.after(()=>site.stop())
 const browser=await chromium.launch({executablePath:process.env.VC_BROWSER||undefined})
 t.after(()=>browser.close())
 const p=await browser.newPage({viewport:{width:1360,height:950}})
 const err=[];p.on('pageerror',e=>err.push(e.message.slice(0,110)));p.setDefaultTimeout(4000)
 const go=async hash=>{await p.goto(site.base+'/#'+hash)}
 const snap=async name=>{if(process.env.SNAPSHOT){mkdirSync(process.env.SNAPSHOT,{recursive:true});await p.screenshot({path:process.env.SNAPSHOT+'/'+name+'.png'})}}
 try{
  await go('learn')
  await p.getByLabel('选择课程方向').selectOption('art')
  assert.equal(await p.locator('.map92 option').count(),30)
  assert.equal(await p.locator('.map92 h2').textContent(),paths.art.work)
  await go('now')
  await p.locator('.primary93 table').waitFor()
  assert.equal(await p.locator('.work93 nav a').count(),8)
  assert.match(await p.locator('.primary93').innerText(),/58635.56/)
  assert.equal(await p.locator('main textarea,main input').count(),0)
  const [pr]=await Promise.all([p.waitForEvent('download'),p.getByText('下载含原件位置的 Markdown',{exact:true}).click()])
  assert.match(require('node:fs').readFileSync(await pr.path(),'utf8'),/python.11/)
  for(let i=1;i<8;i++){
   await go('now-'+i)
   await p.locator('.work93 nav a[aria-current="page"][href="#now-'+i+'"]').waitFor()
   assert.ok((await p.locator('.primary93').textContent()).length>40)
   assert.equal(await p.locator('main textarea,main input').count(),0)
  }
  for(const k of ['now','feed','topic-painting','topic-writing','topic-design','lib','art-archive']){
   await go(k);await p.waitForTimeout(170)
   assert.doesNotMatch(await p.locator('body').innerText(),/孔乙己|鲁迅|朱自清|北斋|维米尔/)
  }
  let n=0
  for(const [k,x] of Object.entries(paths)){
   await go('learn-'+k)
   await p.locator('.plan92 h2').filter({hasText:x.work}).waitFor()
   assert.equal(await p.locator('.plan92 a[href^="#l-"]').count(),x.steps.length,k)
   assert.equal(await p.locator('.stage92').count(),x.steps.length,k)
   n+=x.steps.length
   if(k==='hw')await snap('pathway')
  }
  assert.equal(n,153)
  for(const [k,v] of Object.entries(study)){
   await go('l-'+k)
   await p.locator('.paper92 h1').filter({hasText:v.title}).waitFor()
   assert.equal(await p.locator('.cite92 a').getAttribute('href'),v.url)
   assert.equal(await p.locator('.mat92 table tr').count(),v.table.length)
   assert.doesNotMatch(await p.locator('body').innerText(),/孔乙己|鲁迅|朱自清|北斋/)
   if(k==='art.4'){await p.locator('.ratio92').waitFor();await snap('palette');assert.equal(await p.locator('.ratio92 strong').count(),4)}
   if(k==='art.6'){await p.getByText('展示五秒',{exact:true}).click();await p.getByText('对照原图',{exact:true}).waitFor({timeout:6800});await p.getByText('对照原图',{exact:true}).click()}
   if(k==='art.9'){await p.locator('.shot10 img').first().waitFor();await snap('research')}
   if(k==='art.10')await p.locator('.ls-m .e8').first().waitFor()
   if(k==='art.11')await p.locator('.progrid img').first().waitFor()
  }
  await p.setViewportSize({width:390,height:844})
  for(const k of ['learn','learn-art','l-art.1','l-art.4','l-art.9','l-art.10','l-art.11']){
   await go(k);await p.waitForTimeout(220)
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),k)
  }
  await go('kb-curated')
  const search=p.getByLabel('查课程与章节')
  for(const v of ['孔乙己','鲁迅','北斋']){await search.fill(v);await p.getByText('清空筛选',{exact:true}).waitFor();assert.equal(await p.locator('.row11').count(),0,v)}
  await search.fill('')
  await p.locator('.filters11').getByText('设计研究',{exact:true}).click()
  await p.locator('.filters11 span').filter({hasText:'11 项'}).waitFor()
  await search.fill('1908.00192')
  await p.locator('.row11').filter({hasText:'Walny'}).waitFor()
  await p.setViewportSize({width:1360,height:950})
  await go('lib-wen')
  await p.locator('.plan92').waitFor()
  await go('l-hw.2')
  await p.locator('.compare93 summary').click()
  assert.equal(await p.locator('.deliver10').count(),0)
  assert.ok((await p.locator('.compare93').innerText()).includes('核对方法'))
  await go('l-biz.4')
  await p.getByText(/147,000/).first().waitFor()
  await go('plan')
  await p.locator('.work93').waitFor()
  assert.equal(await p.locator('main textarea,main input').count(),0)
  assert.deepEqual(err,[])
 }catch(e){console.log(p.url(),err);throw e}
})
