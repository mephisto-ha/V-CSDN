import test from 'node:test'
import assert from 'node:assert/strict'
import {start} from '../local/server.mjs'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import {mkdirSync} from 'node:fs'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT||'playwright')
test('本机首次启动、运营后台、关系图、视觉交付、原件与课内核对',async t=>{
 const site=await start({vars:{SETUP_CODE:'local-test'}})
 t.after(()=>site.stop())
 const browser=await chromium.launch({executablePath:process.env.VC_BROWSER||undefined})
 t.after(()=>browser.close())
 const p=await browser.newPage({viewport:{width:1350,height:880}})
 const err=[];p.on('pageerror',e=>err.push(e.message));p.setDefaultTimeout(8000)
 const go=async hash=>{await p.goto(site.base+'/#'+hash);await p.waitForTimeout(380)}
 const snap=async name=>{if(process.env.SNAPSHOT){mkdirSync(process.env.SNAPSHOT,{recursive:true});await p.screenshot({path:process.env.SNAPSHOT+'/'+name+'.png'})}}
 try{
 await go('login-setup')
 await p.locator('.lg9 input').first().waitFor()
 await p.locator('.lg9 input').first().fill('local-test')
 await p.locator('input[autocomplete="username"]').fill('testuser')
 for(const el of await p.locator('.lg9 input[type=password]').all())await el.fill('quiet writing 1974')
 await p.locator('.lg9 form button.btn.main').click()
 await p.waitForURL('**/#kb-private')
 await go('login');await p.locator('.bizadmin').waitFor();await snap('admin')
 await p.getByText('生成兑换码',{exact:true}).click()
 await p.locator('.bizadmin pre').waitFor()
 await p.getByLabel('兑换码',{exact:true}).fill(await p.locator('.bizadmin pre').textContent())
 await p.getByText('兑换',{exact:true}).click()
 await p.getByText(/0 \/ 3000/).first().waitFor()
 const space=(await (await p.request.get(site.base+'/api/spaces')).json()).spaces.find(x=>x.kind==='private')
 for(const [title,body]of [['交付','[[原型]] #设计'],['原型','原始材料 #设计']]){
  const res=await p.request.post(site.base+'/api/docs',{headers:{Origin:site.base},data:{title,body,space:space.id}});assert.equal(res.status(),200)
 }
 await go('kb-private');await p.getByText('我的账号',{exact:true}).first().click()
 await p.locator('.bizgraph summary').click();await p.locator('.biznode').waitFor();assert.equal(await p.locator('.biznode .bizrow').count(),2)
 await go('art');await p.locator('.progrid img').first().waitFor();await p.waitForTimeout(600);await snap('art')
 assert.ok(await p.locator('.progrid img').evaluateAll(a=>a.every(el=>el.naturalWidth>0)))
 await p.getByText('任务管理',{exact:true}).first().click()
 await p.getByText('查看深色',{exact:true}).click()
 await p.waitForFunction(()=>{const im=document.querySelector('.shot10 img');return im?.src.endsWith('tasks-dark.png')&&im.naturalWidth>0})
 await p.locator('.prodesign details summary').first().click()
 assert.match(await p.locator('.prodesign .src10').textContent(),/getTasks/)
 await p.setViewportSize({width:390,height:844})
 for(const [at,label] of [['hw.32','跨平台采样'],['hw.33','技术交底书'],['mlsys.34','算力预算'],['biz.8','订单核算']]){
  await go('l-'+at);await p.locator('.e8-tabs button',{hasText:label}).click()
  await p.locator('.sheet10').waitFor()
  if(at==='hw.32'){assert.match(await p.locator('.src10').textContent(),/adc_read/);await p.getByText('ESP-IDF 5.5.1',{exact:true}).click();assert.match(await p.locator('.src10').textContent(),/adc_cali_raw_to_voltage/)}
  if(at==='mlsys.34'){await p.getByPlaceholder('整机租用小时').fill('2');await p.getByPlaceholder('符合要求的请求数').fill('1000');assert.match(await p.locator('.sheet10').textContent(),/73\.44/)}
  if(at==='hw.33'){await p.locator('.sheet10 details summary').click();await p.locator('.sheet10 textarea').first().fill('样机 II');const [d]=await Promise.all([p.waitForEvent('download'),p.getByText('下载底稿',{exact:true}).click()]);assert.match(d.suggestedFilename(),/交底书/)}
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),at)
 }
 await go('l-python.1');await p.locator('.compare93 summary').click()
 assert.equal(await p.locator('.deliver10').count(),0)
 await go('l-python.2');await p.locator('.crumb93 a[href="#graph-python.2"]').waitFor()
 await p.context().setOffline(true)
 await p.goto(pathToFileURL(resolve('offline.html')).href+'#art')
 await p.locator('.progrid img').first().waitFor()
 assert.ok(await p.locator('.progrid img').evaluateAll(a=>a.every(el=>el.naturalWidth>0)))
 assert.ok(await p.locator('.shot10 img').evaluate(i=>i.src.startsWith('data:')&&i.naturalWidth>0))
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2))
 assert.deepEqual(err,[])
 }catch(e){await snap('error');console.error(p.url(),err,(await p.locator('body').innerText()).slice(0,380));throw e}
})