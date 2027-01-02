import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {execFileSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {graph,extract} from '../cloud/src/relations.mjs'
test('知识网络跨页解析，忽略代码块，隔离未发布、已移除及其他空间的笔记',async()=>{
 const sql=new DatabaseSync(':memory:')
 try{
  sql.exec('CREATE TABLE docs(id,title,version,source,space_id,deleted,updated);CREATE TABLE graph_terms(doc,term,kind)')
  const put=sql.prepare('INSERT INTO docs values(?,?,?,?,?,?,?)'),word=sql.prepare('INSERT INTO graph_terms VALUES (?,?,?)')
  for(let i=0;i<302;i++)put.run('d'+i,'doc'+i,1,'{}','mine',null,302-i)
  for(const a of [['unapproved',0,'mine',null],['removed',1,'mine',42],['foreign',1,'team',null]])put.run(a[0],a[0],a[1],'{}',a[2],a[3],309)
  for(const t of extract('[[doc301#一节|标题]] [[unapproved]] [[removed]] [[foreign]]\n~~~js\n[[doc50]]\n~~~\n#tag'))word.run('d0',t.term,t.kind)
  for(let i=1;i<16;i++)word.run('d'+i,'tag','tag')
  const db={prepare:q=>({bind:(...v)=>({all:()=>({results:sql.prepare(q).all(...v)})})})}
  const spaces=[{id:'mine'}]
  assert.equal(await graph(db,spaces,'team'),null)
  const a=await graph(db,spaces,'mine'),b=await graph(db,spaces,'mine',1)
  assert.equal(a.total,302);assert.equal(a.nodes.length,301);assert.equal(b.nodes.length,3)
  assert.equal(a.pageIds.length,300);assert.equal(a.groups[0].ids.length,16)
  assert.deepEqual(a.edges,[{from:'d0',to:'d301',type:'link',label:'doc301'}])
  assert.deepEqual(a.edges,b.edges);assert.deepEqual(a.unresolved.map(x=>x.target).sort(),['foreign','removed','unapproved'])
 }finally{sql.close()}
})
test('完整课表与命令行使用相同的关联边，课号、术语、源码行可追溯',()=>{
 const {nodes,edges}=JSON.parse(readFileSync(new URL('../ai/network.json',import.meta.url)))
 const at=new Set(nodes.map(n=>n.at))
 assert.equal(at.size,665)
 assert.equal(new Set(nodes.map(x=>x.question)).size,623)
 for(const x of nodes){
  assert.ok(x.question&&x.abstract,x.at)
  if(x.kind==='code')assert.ok(x.lines?.length&&x.links.some(([name])=>name.startsWith('对照文档')),x.at)
 }
 assert.equal(new Set(edges.flatMap(e=>e.slice(0,2))).size,at.size)
 for(const [a,b] of edges)assert.ok(at.has(a)&&at.has(b)&&a!==b)
 const run=cmd=>JSON.parse(execFileSync(process.execPath,['cli/vcsdn.mjs',cmd,'eng.18'],{cwd:new URL('../',import.meta.url),encoding:'utf8'}))
 const {course,relations}=run('evidence')
 assert.equal(course.at,'eng.18')
 assert.ok(course.lines.some(x=>x.n===128))
 assert.ok(relations.some(x=>x.type==='concept'&&x.at==='db.8'&&x.label==='事务'))
 assert.deepEqual(run('related').relations,relations)
})