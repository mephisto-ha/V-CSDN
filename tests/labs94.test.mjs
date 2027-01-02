// 核对实验、退款证据表与图谱关系。先执行 node source/build.cjs
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {createRequire} from 'node:module'
const require=createRequire(import.meta.url),{chromium}=require(process.env.PLAYWRIGHT||'playwright'),serve=require('./serve.cjs')
const root=fileURLToPath(new URL('../',import.meta.url)),read=f=>JSON.parse(fs.readFileSync(root+f,'utf8'))
test('实验记录对应真实课号，来源文件和输出齐全',()=>{
 const {labs,ranAt}=read('source/labs94.json'),{nodes,network}=read('ai/network.json'),ids=new Set(nodes.map(n=>n.at))
 assert.match(ranAt,/^\d{4}-\d\d-\d\d$/)
 for(const [at,x] of Object.entries(labs)){assert.ok(ids.has(at),at);assert.ok(x.q&&x.code&&x.why&&x.engine&&x.cmd,at);assert.ok(fs.readFileSync(root+'labs/'+x.file,'utf8').includes(x.q),at)}
 for(const t of ['c','python','js','ts','rust','java'])assert.ok(Object.keys(labs).filter(k=>k.split('.')[0]===t).length>=15,t)
 const body=read('web/data/passages.json'),links=network.links.filter(l=>l[2]==='term')
 assert.equal(links.length,302)
 for(const l of links)if(l[4].s)assert.ok(body[l[4].at].includes(l[4].s),l.join())
 assert.ok(links.filter(l=>l[4].k!=='rel').length>=160)
})
test('读者先作答再看输出，退款区分受理与到账，图谱给出依据',async()=>{
 const s=await serve(root,0),b=await chromium.launch({executablePath:process.env.VC_BROWSER||undefined})
 try{
  const p=await b.newPage({viewport:{width:390,height:844}}),err=[],base='http://127.0.0.1:'+s.address().port+'/V-CSDN/#'
  p.on('pageerror',e=>err.push(e.message))
  await p.goto(base+'l-c.14');await p.locator('.lab94').waitFor();assert.equal(await p.locator('.out94').count(),0)
  await p.getByRole('button',{name:'查看运行结果'}).click();assert.match(await p.locator('.out94').textContent(),/int\* 走了 4 字节/)
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  await p.goto(base+'l-eng.18');await p.locator('.e8-tabs button',{hasText:/^退款推演$/}).click();assert.match(await p.locator('.rf9').textContent(),/资金已到账/);assert.doesNotMatch(await p.locator('.rf9').textContent(),/100 元退给用户/)
  await p.goto(base+'l-art.9');await p.locator('.paper92').getByText('dashboard/data.json').waitFor()
  await p.goto(base+'graph-transaction');await p.locator('.rel94').first().waitFor();assert.match(await p.locator('.chosen94').textContent(),/包含|先弄懂/)
  assert.deepEqual(err,[])
 }finally{await b.close();s.close()}
})
