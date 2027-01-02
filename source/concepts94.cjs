// Keep the legacy glossary IDs so incoming links and article diagrams still work.
// Extra nodes use course wording. Their sources are course numbers, not invented definitions.
const extra=[
 ['vue','Vue','前端','component state ts unittest','eng.17'],
 ['threejs','Three.js','图形','webgl drawcall shader','ts.22'],
 ['nginx','Nginx','后端','proxy http rollback','eng.19'],
 ['fastapi','FastAPI','后端','api di orm','python.16 webdev.23'],
 ['docker','Docker','工程','container env rollback','linux.28 pyweb.15 pyweb.16 eng.19'],
 ['refund','退款','商业','transaction idempotent retry amount','eng.18 biz.7'],
 ['amount','销售净额','商业','quote refund','biz.7 research.8'],
 ['quote','项目报价','商业','cost sbom','biz.4 biz.8 biz.9 sec.48'],
 ['cost','推理成本','商业','gpu vllm','mlsys.33 mlsys.34'],
 ['opensource','开源项目申请','职业','git reviewsoft','research.11 career.3 biz.10'],
 ['reviewsoft','软件同行评审','科研','unittest reproducible','research.10'],
 ['zotero','Zotero','科研','reproducible prereg','research.7'],
 ['reproducible','实验复现','科研','crossval env git','research.3 research.9'],
 ['attention','注意力机制','AI','llm embedding transformer','dl.22 dl.23 dl.24 dl.25 llm.37'],
 ['transformer','Transformer','AI','token neuralnet','dl.25 llm.3 llm.37'],
 ['vllm','vLLM','AI','llm token eval','mlsys.32'],
 ['gpu','GPU','AI','shader neuralnet parallel float','mlsys.10 dl.14 mlsys.33'],
 ['parallel','分布式训练','AI','gradient backprop','mlsys.17 mlsys.18 mlsys.20 mlsys.21'],
 ['dsh','DeepSeek Harness','AI','agent leastpriv approval','aiapp.9 sec.45'],
 ['approval','人工审批','安全','authz toolcall','sec.45 aiapp.15'],
 ['ragflow','RAGFlow','AI','rag authz eval','aiapp.16'],
 ['multiagent','多智能体协作','AI','agent toolcall','llm.28 aiapp.14'],
 ['sbom','软件物料清单','安全','ci signature','sec.46 sec.47'],
 ['kicad','KiCad','硬件','pcb erc parts','hw.28 hw.30'],
 ['parts','硬件用料表','硬件','pcb quote','hw.30 biz.8'],
 ['esp','ESP-IDF','硬件','gpio adc uart','hw.14 hw.17 hw.32'],
 ['enclosure','参数化外壳','硬件','pcb perspective','hw.31 art.10'],
 ['godot','Godot','动画','keyframe fsm','game.1 game.5 game.21 game.24 anim.1'],
 ['palette','界面配色','设计','saturation valuekey a11y','art.4 art.5 art.11'],
 ['typeface','中文字体','设计','a11y compositionart','art.7'],
 ['saliency','视觉显著性','设计','compositionart palette eval','art.6 art.8'],
 ['dashboard','经营看板','设计','component palette amount','art.9'],
]
const focus={
 float:'python.11 mlsys.9 csbase.3',complement:'csbase.3',
 transaction:'db.8 eng.18 db.5',idempotent:'eng.18 eng.16',retry:'eng.18',lock:'db.9',sql:'db.2 db.3 db.1',
 proxy:'eng.19',ci:'eng.17 game.24',rollback:'eng.19 linux.28',reducer:'js.31',rag:'aiapp.16 llm.32',agent:'llm.18 aiapp.14',llm:'llm.37 llm.38',
 adc:'hw.32',pcb:'hw.30',gpio:'hw.28 hw.32',uart:'c.28 hw.17',toolcall:'llm.24 llm.19',authz:'aiapp.16 sec.15',
 compositionart:'art.6',saturation:'art.4',crossval:'research.9',component:'eng.17 art.9',fsm:'game.21 cpp.22',http:'csbase.7 webdev.18',eventloop:'js.24'
}
module.exports=function concepts(terms,courses){
 const by=new Map(courses.map(c=>[c.at,c])),ids=new Set(terms.map(t=>t.id)),links=[],seen=new Set()
 const extend=extra.map(([id,n,c,r,at])=>{
  if(ids.has(id))throw Error(id)
  ids.add(id)
  const l=at.split(' ')
  return {id,n,c,r:r.split(' '),al:id==='dsh'?['dsh']:[],arts:[],lead:l[0],at:l}
 })
 const all=[...terms,...extend]
 const join=(a,b,type,label)=>{
  if(!ids.has(a)||!ids.has(b)&&!by.has(b))throw Error('无效概念关联 '+a+' '+b)
  const key=[a,b].sort().join('/')
  if(!seen.has(key)){links.push([a,b,type,label]);seen.add(key)}
 }
 for(const t of all){
  for(const id of t.r)join(t.id,id,'term','相关概念')
  for(const at of t.at||focus[t.id]?.split(' ')||[])join(t.id,at,'mentions','课内案例')
  for(const r of courses){
   if(r.at!==r.canonical)continue
   if(t.arts.includes(r.id)){join(t.id,r.at,'mentions','原文关联');continue}
   const text=[r.title,...r.heads.filter(x=>x.length<76)].join(' ').normalize('NFKC')
   const names=[t.n,...t.al].filter(x=>x&&x.length>1&&x.length<26&&!/^(连接|状态|接口|分层|分支|授权|会话|副本|正则|指令|图形|接口约定|变量|图|通信|控制|网关|签名|建模|请求|消息|数组元素)$/.test(x))
   const match=names.find(x=>/^[a-z0-9. +/_-]+$/i.test(x)?new RegExp('(^|[^a-z0-9])'+x.replace(/[.+]/g,'\\$&')+'([^a-z0-9]|$)','i').test(text):text.includes(x))
   if(match)join(t.id,r.at,'mentions','标题或小节 · '+match)
  }
 }
 return {extend,links}
}