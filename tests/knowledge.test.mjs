import test from 'node:test'
import assert from 'node:assert/strict'
import {start} from '../local/server.mjs'
import {createRequire} from 'node:module'
import {mkdirSync} from 'node:fs'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT||'playwright')
test('知识库原件、收藏、关联去重、文件夹预览和移动布局',async t=>{
 const site=await start()
 t.after(()=>site.stop())
 const browser=await chromium.launch({executablePath:process.env.VC_BROWSER||undefined})
 t.after(()=>browser.close())
 const p=await browser.newPage({viewport:{width:1340,height:910}})
 const err=[];p.on('pageerror',e=>err.push(e.message.slice(0,110)));p.setDefaultTimeout(6500)
 const go=async hash=>{await p.goto(site.base+'/#'+hash);await p.waitForTimeout(280)}
 const snap=async name=>{if(process.env.SNAPSHOT){mkdirSync(process.env.SNAPSHOT,{recursive:true});await p.screenshot({path:process.env.SNAPSHOT+'/'+name+'.png'})}}
 try{
  await go('kb-curated')
  await p.locator('.view93 h2').waitFor()
  await p.locator('.filters11 button').nth(1).click()
  assert.match(await p.locator('.filters11 span').textContent(),/^38/)
  await snap('knowledge')
  const search=p.getByLabel('查课程与章节')
  await search.fill('AdminOrderService.java')
  await p.locator('.view93').filter({hasText:'事务与幂等'}).waitFor()
  await search.fill('退款')
  await p.locator('.view93').filter({hasText:'事务与幂等'}).waitFor()
  await p.getByText('收藏到本机',{exact:true}).click()
  await p.getByText('已收藏 · 查看本机资料',{exact:true}).click()
  await p.locator('.kb9 article h1').waitFor()
  assert.match(await p.locator('.kb9 article').textContent(),/AdminOrderService.java/)
  await p.locator('.kb9 article .src9 a').click()
  await p.locator('.ls-m .e8').first().waitFor()
  await go('kb-curated')
  await p.getByText('请求退款 · L128').first().click()
  await p.locator('.e8-code .now8[data-row="128"]').waitFor()
  await go('graph-eng.18')
  await p.locator('[data-current="eng.18"]').waitFor()
  const titles=await p.locator('.near94 button').allTextContents()
  assert.ok(titles.length>6)
  assert.equal(new Set(titles.map(x=>x.split('　')[0])).size,titles.length)
  await p.locator('.near94 button').filter({hasText:'MySQL 事务'}).click()
  await p.locator('[data-current="db.8"]').filter({hasText:'MySQL 事务'}).waitFor()
  await go('kb-private')
  await p.locator('.docs93 summary').click()
  await p.locator('.docs93 input[type=file]').setInputFiles(process.cwd()+'/examples/vault')
  await p.locator('.docs93 [role=status]').filter({hasText:'打开 3 篇'}).waitFor()
  await p.locator('.docs93 .biznode').waitFor()
  await p.locator('.docs93 .net canvas').waitFor()
  assert.match(await p.locator('.docs93').innerText(),/打开 3 篇/)
  await p.setViewportSize({width:390,height:844})
  for(const [route,css] of [['kb-curated','.view93'],['graph-eng.18','.chosen94'],['now','.primary93'],['l-art.9','.shot10 img'],['l-art.11','.progrid img']]){
   await go(route);await p.locator(css).first().waitFor()
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),route)
  }
  assert.deepEqual(err,[])
 }catch(e){await snap('study-error');console.error(p.url(),err,(await p.locator('body').innerText()).slice(0,200));throw e}
})
