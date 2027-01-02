import {Force94,groups94,groupOf94} from './force94.jsx'
import {useLibrary,Pin,find} from './hub93.jsx'
import {useNotes,saveFile} from './store.js'
const React=window.React,{useState:S,useMemo:M,useEffect:E}=React
const categories=[['webdev','app','js','ts'],['db','pyweb'],['c','cpp','java','python','rust','linux','eng'],['sec'],['ml','aiapp','llm','mlsys','research','dl','mathai'],['csbase'],['hw'],['anim','art','game','unity','ue'],['career','biz']]
const norm=s=>String(s||'').trim().normalize('NFKC').toLowerCase()
function make(lib,data){
 const terms=[...data.terms,...lib.network.extend]
 const points=terms.map(t=>({id:t.id,label:t.n,g:groupOf94(t.c),kind:'term',t}))
 for(const r of lib.nodes)points.push({id:r.at,label:r.title,g:categories.findIndex(a=>a.includes(r.tid)),kind:'art',r})
 const dict=new Map(points.map(x=>[x.id,x])),next=new Map(points.map(x=>[x.id,new Map()]))
 function add(a,b,k,s,rev,why){
  const m=next.get(a),v=m.get(b)||{node:dict.get(b),reasons:[]}
  const hint=k==='sequence'?(rev?'上一课':'下一课'):k==='file'?'同一文件 · '+s.split('/').pop():k==='workflow'?(rev?'前序 · ':'后续 · ')+s:k==='concept'?'共同术语 · '+s:rev&&['theory','case','practice'].includes(k)?'被引用 · '+s:s
  if(k==='term'){v.rel=rev?why.back:s;v.why=why}
  if(!v.reasons.includes(hint))v.reasons.push(hint)
  m.set(b,v)
 }
 for(const [a,b,k,s,why] of [...lib.network.links,...lib.edges]){add(a,b,k,s,false,why);add(b,a,k,s,true,why)}
 return {points,dict,next,terms}
}
function graph(index,hidden,show,center,steps){
 const {points,dict,next}=index
 const allowed=x=>x&&!hidden.has(x.g)&&(show||x.t)
 const nodes=[],links=[],included=new Set()
 if(center&&allowed(dict.get(center))){
  let queue=[center];included.add(center)
  for(let j=0;j<steps;j++){
   const later=[]
   for(const id of queue)for(const {node} of next.get(id).values())if(!included.has(node.id)&&allowed(node)){
    included.add(node.id);later.push(node.id)
   }
   queue=later
  }
 }else for(const x of points)if(allowed(x))included.add(x.id)
 for(const x of points)if(included.has(x.id)){
  nodes.push(x)
  for(const key of next.get(x.id).keys())if(included.has(key)&&key>x.id)links.push([x.id,key])
 }
 return {nodes,links}
}
export function Network94(props){
 const [lib,loading]=useLibrary('catalogue')
 if(!lib)return <div className="full"><div className="card phead">{loading}</div></div>
 return <View {...props} lib={lib}/>
}
function View({lib,id,D,data}){
 const index=M(()=>make(lib,data),[lib,data]),{terms,dict,next}=index
 const {list}=useNotes(),initial=dict.get(id)
 const [sel,set]=S(initial?.id||''),[show,overlay]=S(!!initial?.r),[near,scope]=S(!!initial),[hidden,hide]=S(new Set()),[steps,depth]=S(2),[q,query]=S(''),[focus,pan]=S(0)
 const side=React.useRef(),selected=dict.get(sel),t=selected?.t,r=selected?.r
 const center=near?sel:''
 const net=M(()=>graph(index,hidden,show,center,steps),[index,hidden,show,center,steps])
 const adjacent=[...next.get(sel)?.values()||[]]
 const related=adjacent.filter(x=>x.node.t),courses=adjacent.filter(x=>x.node.r)
 const hits=M(()=>{
  const w=norm(q)
  if(!w)return []
  const names=terms.filter(t=>[t.n,t.id,...t.al].some(v=>norm(v).includes(w))).sort((a,b)=>Number(norm(b.n)===w)-Number(norm(a.n)===w))
  return [...names.map(t=>dict.get(t.id)),...find(lib,null,'','',w).map(({r})=>dict.get(r.at))]
 },[q,index,lib])
 const clear=()=>{set('');scope(false);query('');if(id)location.hash='graph'}
 const select=(id,locate=false)=>{
  const x=dict.get(id)
  if(!x)return
  if(hidden.has(x.g)){const h=new Set(hidden);h.delete(x.g);hide(h)}
  if(x.r)overlay(true)
  set(id);query('')
  if(locate&&!near)pan(v=>v+1)
  if(side.current)side.current.scrollTop=0
 }
 E(()=>{if(initial){select(initial.id);scope(true)}else {set('');scope(false)}},[id])
 const toggle=g=>{
  const next=new Set(hidden)
  if(next.has(g))next.delete(g);else next.add(g)
  if(next.size===groups94.length)next.clear()
  hide(next)
  if(selected&&next.has(selected.g))clear()
 }
 const chips=nodes=><div className="chips">{nodes.map(x=><button key={x.id} onClick={()=>select(x.id,true)}>{x.label}</button>)}</div>
 const doc=(x)=> <button className="netlink94" key={x.node.id} onClick={()=>select(x.node.id,true)}><small>{x.node.id}　{x.reasons.join(' / ')}</small>{x.node.label}</button>
 const detail=selected&&<div className="term chosen94" data-current={sel}>
 <p className="term-h"><b>{selected.label}</b><span>{t?t.c:r.at}</span></p>
 {t?<>{t.d&&<p>{t.d}。</p>}{t.lead&&<p>{dict.get(t.lead)?.r.question}</p>}
 {t.al.length>0&&<p className="hint">{t.al.join(' · ')}</p>}</>:<>
 <small>{r.stack}{r.topic!==r.title?' · '+r.topic:''}</small><p>{r.question}</p>
 <div className="actions94"><D className="btn main" to={'/l/'+r.at}>打开原课</D><Pin D={D} r={r}/></div>
 {r.abstract&&<details><summary>查看段落与来源</summary><p>{r.abstract}</p>{r.links.map(([n,u])=><p key={u}><a href={u} target="_blank" rel="noreferrer">{n} ↗</a></p>)}</details>}
 {(list||[]).filter(n=>n.source?.at===r.at).map(n=><p key={n.id}><D to={'/kb/private-'+n.id}>{n.title} ›</D></p>)}
 </>}
 {related.length>0&&<><h3>相关概念 · {related.length}</h3>{t?[...related].sort((a,b)=>(a.rel==='相关')-(b.rel==='相关')).map(x=><div className="rel94" key={x.node.id}>{x.rel||'关联'}　<button onClick={()=>select(x.node.id,true)}>{x.node.label}</button>{x.why?.s?<small>“{x.why.s}” <D to={'/l/'+x.why.at}>{x.why.at}</D></small>:<small>课文里没有同时提到两者的句子，由编者关联</small>}</div>):chips(related.map(x=>x.node))}</>}
 {courses.length>0&&<div className="near94"><h3>关联课程 · {courses.length}</h3>{courses.map(doc)}</div>}
 <div className="actions94"><D to={'/graph/'+sel}>定位到本节点</D><button className="link" onClick={()=>saveFile('network-'+sel+'.json',JSON.stringify({current:r||t,connections:adjacent.map(({node,reasons})=>({id:node.id,title:node.label,reasons}))},null,2),'application/json')}>导出关联</button></div></div>
 return <div className="full graph94">
 <header className="card phead"><h1>概念网络</h1><p>{terms.length} 个概念　{lib.nodes.length} 个课位　·　拖动节点或空白处，滚轮缩放。点击节点查看解释和课程。</p></header>
 <div className="desk two">
 <section className="desk-main" aria-label="网络图">
 <div className="desk-bar wrap">
 <div className="seg" role="group" aria-label="范围"><button aria-pressed={!center} onClick={clear}>全部</button><button disabled={!sel} aria-pressed={!!center} onClick={()=>scope(true)}>只看选中的周围</button></div>
 {center&&<label className="inl">距离<input type="range" min={1} max={3} value={steps} onChange={e=>depth(+e.target.value)}/>{steps} 步</label>}
 <label className="inl"><input type="checkbox" checked={show} onChange={e=>{if(r&&!e.target.checked)clear();overlay(e.target.checked)}}/>显示教程</label>
 </div>
 <Force94 net={net} sel={sel} focus={focus} onPick={select} onClear={clear}/>
 <ul className="legend gl">{groups94.map((group,i)=><li key={group.n}><button aria-pressed={!hidden.has(i)} onClick={()=>toggle(i)}><i style={{'--l':group.light,'--d':group.dark}}/>{group.n}</button></li>)}</ul>
 </section>
 <aside className="desk-side" ref={side} aria-label="名词解释">
 <label className="field">查名词或课程<input autoComplete="off" value={q} placeholder="例如 事务、I2C、eng.18" onChange={e=>query(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&hits[0]&&!e.nativeEvent.isComposing)select(hits[0].id,true);if(e.key==='Escape')query('')}}/></label>
 {q.trim()?<ul className="found">{hits.map(x=><li key={x.id}><button onClick={()=>select(x.id,true)}><b>{x.label}</b>{x.t?.c||x.id}</button></li>)}{!hits.length&&<li className="hint">没有匹配的概念或课程</li>}</ul>:detail||<>
 <p className="hint pad0">常用概念</p>{chips(['http','transaction','agent','gpio','process','state','vllm','kicad','palette'].map(x=>dict.get(x)))}
 <p className="hint start94">圆点表示概念，大小取决于直接关联的数量。勾选「显示教程」可查看方形课程节点。</p>
 <details className="idx94"><summary>节点目录 · {net.nodes.length}</summary>{net.nodes.map(x=><button className="netlink94" key={x.id} onClick={()=>select(x.id,true)}>{x.label}</button>)}</details>
 </>}
 <p className="foot94"><D to="/kb/private">私人知识库 ›</D></p></aside>
 </div></div>
}