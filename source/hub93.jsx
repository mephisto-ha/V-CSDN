import {part} from './data.js'
import {useNotes,saveNote,saveFile} from './store.js'
import {info,ReviewPoint} from './study.jsx'
import details from './practice93.json'
import studies from './design-research.json'
import paths from './workflows92.json'
const React=window.React,{useState:S,useEffect:E,useMemo:M}=React
const fold=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/\s+/g,' ').trim()
function useLibrary(name,active=true){
 const [data,set]=S(null),[msg,warn]=S(''),[n,retry]=S(0)
 E(()=>{if(!active)return;let on=true;warn('');part(name).then(x=>{if(on)set(x)},e=>{if(on)warn(e.message)});return()=>{on=false}},[name,n,active])
 return [data,msg?<p role="alert">{msg} <button onClick={()=>retry(n+1)}>重试</button></p>:<p role="status">正在读取资料…</p>]
}
function linkBody(r){
 const file=r.heads.filter(x=>/\.[a-z]{1,6}\b/i.test(x)).slice(0,6)
 return ['# '+r.title,r.stack+' · '+r.topic,r.question,r.abstract, ...(r.lines||[]).map(x=>x.path+' L'+x.n+'\n\n    '+x.s),...file,...r.links.map(([n,u])=>n+' '+u),'课程　'+r.at].join('\n\n')
}
function Pin({r,D}){
 const [id,set]=S(''),{list}=useNotes()
 const found=list?.find(n=>n.source?.at===r.at&&n.source?.mode==='reference')
 const run=async()=>{set('*');try{const n=await saveNote({title:r.title,body:linkBody(r),source:{name:r.title,at:r.at,mode:'reference',url:r.links[0]?.[1]}});set(n.id)}catch{set('!')}}
 return found||id.startsWith('n')?<D to={'/kb/private-'+(found?.id||id)}>已收藏 · 查看本机资料</D>:<button className="link" disabled={id==='*'||!list} onClick={run}>{id==='!'?'重试收藏':'收藏到本机'}</button>
}
function Neighbours({lib,r,D}){
 const dict=M(()=>Object.fromEntries(lib.nodes.map(x=>[x.at,x])),[lib])
 const near=lib.edges.filter(([a,b])=>a===r.at||b===r.at).sort((a,b)=>Number(a[2]==='sequence')-Number(b[2]==='sequence'))
 const used=new Set()
 return <div className="links93">{near.filter(([a,b])=>{const k=a===r.at?b:a;if(used.has(k))return false;used.add(k);return true}).slice(0,6).map(([a,b,k,l],i)=>{const x=dict[a===r.at?b:a];return <D key={i} to={'/l/'+x.at}><small>{k==='sequence'?(a===r.at?'下一课':'上一课'):l}</small> {x.title}</D>})}</div>
}
function Point({lib,r,D,excerpt}){
 const g=info(r.at),p=studies[r.at],extra=details[r.at]
 const labels=M(()=>Object.fromEntries(lib.nodes.map(x=>[x.at,x.title])),[lib])
 return <article key={r.at} className="view93 row11">
 <div className="meta93">{r.stack}　/　{r.topic===r.title?r.stage:r.topic} <small>{r.at}</small></div>
 <h2>{g||p?r.question:r.title}</h2><div className="source93">{g||p?<D to={'/l/'+r.at}>{r.title} ↗</D>:r.question}　{r.origin}</div>
 {excerpt&&<blockquote>{excerpt}</blockquote>}
 {r.abstract&&<p>{r.abstract}</p>}
 {r.lines?.length>0&&<div className="code93">{r.lines.map((x,i)=><div key={i}><small>{x.path.split('/').pop()}　L{x.n}　{x.label}</small><pre>{x.s}</pre></div>)}</div>}
 {p&&<><p>{p.bound}</p><p>{p.job}</p></>}
 {extra&&<details><summary>{extra.intro}</summary>{extra.parts.map(([h,d])=><p key={h}><b>{h}</b>　{d}</p>)}{extra.links.map(([n,u])=><a key={u} href={u} target="_blank" rel="noreferrer">{n} ↗　</a>)}</details>}
 {g?<ReviewPoint at={r.at} D={D} labels={labels} compact/>:<div className="contents93">{r.heads.filter(x=>!/(课前测验|课前小测|课后测验|你将学到什么|云端开发|接下来的5分钟)/.test(x)).slice(0,7).map((s,i)=><span key={i}>{s}</span>)}</div>}
 <div className="bar9"><D className="btn main" to={'/l/'+r.at}>打开{g?'案例':'课程'}</D><D to={'/graph/'+r.at}>知识网络</D><Pin D={D} r={r}/></div>
 {r.links.map(([n,u],i)=><a className="origin93" key={i} href={u} target="_blank" rel="noreferrer">{n} ↗</a>)}
 <h3>关联阅读</h3><Neighbours lib={lib} r={r} D={D}/></article>
}
function find(lib,text,t,filter,q){
 const words=fold(q).split(/\s+/).filter(Boolean),a=[]
 for(const r of lib.nodes){
  if(t&&r.tid!==t||filter==='case'&&!info(r.at)||filter==='paper'&&!studies[r.at]||filter==='code'&&r.kind!=='code'||filter==='base'&&r.kind!=='text')continue
  if(!t&&!q&&r.at!==r.canonical)continue
  const h=fold([r.at,r.stack,r.title,r.topic,r.stage,r.question].join(' ')),s=fold([r.track,...r.heads,...r.links.flat(),r.abstract,studies[r.at]?.by].join(' '))
  let score=0,excerpt='',ignore=false
  for(const w of words){
   if(r.at===w){score+=100;continue}
   if(h.includes(w)){score+=10;continue}
   if(s.includes(w)){score+=6;continue}
   const body=text?.[r.canonical]||'',idx=body.toLowerCase().indexOf(w)
   if(idx<0){ignore=true;break}
   excerpt=body.slice(Math.max(0,idx-44),idx+w.length+92);score+=1
  }
  if(!ignore)a.push({r,score,excerpt})
 }
 return a.sort((a,b)=>b.score-a.score||(!t&&(!filter||filter==="case")?weight(a.r)-weight(b.r):0))
}
export function Library93({D,data,initial}){
 const [lib,loading]=useLibrary('catalogue'),[q,set]=S(''),[track,pick]=S(''),[mode,view]=S(initial||''),[focus,select]=S(''),[limit,more]=S(30),[needle,lookup]=S('')
 E(()=>{const f=setTimeout(()=>lookup(q.trim()),140);return()=>clearTimeout(f)},[q])
 const [texts,pending]=useLibrary('passages',!!needle)
 const matches=M(()=>lib?find(lib,texts,track,mode,needle):[],[lib,texts,track,mode,needle])
 const active=matches.find(x=>x.r.at===focus)||matches[0]
 if(!lib)return loading
 const change=(f,x)=>{select('');f(x);more(30)}
 return <div className="ed-box kb9-pad browse93">
 <div className="search93"><input type="search" placeholder="搜索问题、课号、正文或文件名" aria-label="查课程与章节" value={q} onChange={e=>change(set,e.target.value)}/>
 <select aria-label="方向" value={track} onChange={e=>change(pick,e.target.value)}><option value="">全部方向</option>{data.course.tracks.map(t=><option key={t.id} value={t.id}>{t.n}</option>)}</select></div>
 <div className="filters11">{[['','全部'],['case','项目案例'],['base','基础与专题'],['paper','设计研究'],['code','示例源码']].map(([k,v])=><button key={k} aria-pressed={mode===k} onClick={()=>change(view,k)}>{v}</button>)}<span>{matches.length} 项</span></div>
 {needle&&!texts&&pending}
 {!active?<p>没有匹配的资料。<button className="link" onClick={()=>{set('');lookup('');pick('');change(view,'')}}>清空筛选</button></p>:<div className="split93">
 <nav aria-label="检索结果" key={track+':'+mode+':'+needle}>{matches.slice(0,limit).map(({r})=><button className="ask11" aria-current={active.r.at===r.at?'true':undefined} key={r.at} onClick={()=>select(r.at)}><small>{r.stack}　·　{r.at}</small><b>{r.title}</b><span>{r.question}</span></button>)}{matches.length>limit&&<button className="link" onClick={()=>more(limit+35)}>更多结果</button>}</nav>
 <Point key={active.r.at} lib={lib} r={active.r} D={D} excerpt={active.excerpt}/></div>}
 </div>
}
const priority=['eng.18','hw.30','art.9','research.9','aiapp.16','biz.7','llm.37','mlsys.32','game.21','sec.48']
const weight=r=>priority.includes(r.at)?priority.indexOf(r.at):info(r.at)?50:100
export function Field93({at}){
 const x=details[at]
 if(!x||at==='biz.4')return null
 return <section className="field93"><h3>{x.intro}</h3>{x.parts.map(([k,t])=><p key={k}><b>{k}</b>　{t}</p>)}<div>{x.links.map(([n,u])=><a key={u} href={u} target="_blank" rel="noreferrer">{n} ↗</a>)}</div></section>
}
function PrimaryExample({lib,i,D,map}){
 const target=['biz.7','eng.18','art.4','hw.30','aiapp.14','research.9','game.21','sec.46'][i]
 const r=map[target],sample=lib.retail
 if(!r)return null
 return <div className="primary93"><div className="meta93"><b>课内原件</b>　<D to={'/l/'+target}>{r.title} ↗</D></div>
 {i===0?<><div style={{overflowX:'auto'}}><table><thead><tr>{['源行','发票号','货号','数量','行金额 / GBP'].map(x=><th key={x}>{x}</th>)}</tr></thead><tbody>{sample.rows.map(a=><tr key={a[0]}>{[a[0],a[1],a[2],a[4],(a[8]/10000).toFixed(2)].map((x,j)=><td key={j}>{x}</td>)}</tr>)}</tbody></table></div>
 <p>同样是 C 开头的负数单，143 行是折扣，156 行是货品。把它们都记成实物退货会高估退货量。2010 年 12 月 1 日共 {sample.lines.toLocaleString('en-US')} 行，按原表带符号行金额合计 £{(sample.amount/10000).toFixed(2)}。表中仅列出三行样本。</p></>:i===2?<div className="picture93"><img src={window.__MODERN?.['shopping_bags_flat.svg']||'assets/modern/shopping_bags_flat.svg'} alt="微软购物袋平面版"/><img src={window.__MODERN?.['shopping_bags_high_contrast.svg']||'assets/modern/shopping_bags_high_contrast.svg'} alt="高对比版"/><p>Microsoft Fluent Emoji · MIT<br/>在平面版里，前袋和后袋靠色块相互遮挡。切换到高对比版后，沿两袋相交处查看分界线。</p></div>:<>
 {r.lines.slice(0,3).map((x,j)=><div className="snippet93" key={j}><small>{x.path.split('/').pop()} · L{x.n}</small><code>{x.s}</code></div>)}
 {r.abstract&&<p>{r.abstract}</p>}</>}
 </div>
}
export function Work93({D,id}){
 const [lib,loading]=useLibrary('catalogue')
 const i=paths[Number(id)]?Number(id):0,[name,goal,steps]=paths[i]
 const map=Object.fromEntries((lib?.nodes||[]).map(r=>[r.at,r]))
 if(!lib)return <div className="ed-box kb9-pad">{loading}</div>
 return <div className="vsite ed-section"><section className="ed-box work93">
 <nav><h1>工作流</h1>{paths.map(([n],j)=><D key={n} aria-current={i===j?'page':undefined} to={'/now/'+j}>{n}</D>)}</nav>
 <article><h2>{name}</h2><p>{goal}</p><PrimaryExample D={D} i={i} map={map} lib={lib}/>
 <button className="link" onClick={()=>saveFile(name+'.md',['# '+name,goal,...steps.map(([at,t,desc])=>['## '+t,desc,linkBody(map[at])].join('\n\n'))].join('\n\n'),'text/markdown')}>下载含原件位置的 Markdown</button>
 {steps.map(([at,t,desc],j)=>{const r=map[at];return <section key={at}><small>{String(j+1).padStart(2,'0')}　{r.stack}　/　{r.topic}</small><h3>{t}</h3><p>{desc}</p>
 <D to={'/l/'+at}>{r.title} ↗</D>　<D to={'/graph/'+at}>关联资料</D></section>})}</article>
 </section></div>
}
export function Lesson93({t,i,D,at}){
 const guide=t.reading?.[at],example=guide?.sample,ln=example?.line
 const s=t.stages[i],related=paths.map(([n,,steps],j)=>[n,j,steps.findIndex(row=>row[0]===at),steps]).filter(x=>x[2]>=0)
 return <div className="crumb93"><D to={'/learn/'+t.id}>{t.n}</D><span> / {s.subject}</span><D to={'/graph/'+at}>知识网络 ↗</D>
 {guide&&(example?<details open={at==='ue.8'}><summary>{guide.q}</summary><p>{example.guide}</p>{ln&&<p style={{overflowWrap:'anywhere'}}><b>{ln.path}　L{ln.n}</b>　<code>{ln.s}</code></p>}<a href={example.ref[1]} rel="noreferrer" target="_blank">{example.ref[0]} ↗</a></details>:<span style={{display:'block',fontSize:'14px',marginTop:'7px',color:'#263e56'}}>{guide.q}</span>)}
 {related.map(([name,j,k,steps])=><details key={name}><summary>{name} · {steps[k][1]}</summary><p>{steps[k][2]}</p><D to={'/now/'+j}>完整流程</D>　{k>0&&<D to={'/l/'+steps[k-1][0]}>上一步　{steps[k-1][1]} </D>}　{steps[k+1]&&<D to={'/l/'+steps[k+1][0]}>下一步　{steps[k+1][1]}</D>}</details>)}
 </div>
}
function Lab94({at}){
 const [all]=useLibrary('labs94'),[open,show]=S(false),x=all?.labs[at]
 E(()=>show(false),[at])
 if(!x)return null
 const save=()=>saveFile(at+({c:'.c',cpp:'.cpp',python:'.py',js:'.mjs',ts:'.ts',rust:'.rs',java:'.java',sh:'.sh',mysql:'.sql'})[x.lang],x.code+'\n','text/plain')
 return <section className="lab94" aria-label="核对实验"><h3>核对实验 · {x.title}</h3>{x.lang==='mysql'&&<p>只在独立的 MySQL 测试实例中运行。请使用仓库中的 <code>python labs/run.py db --check --mysql</code>，每次执行使用独立临时库。</p>}<p className="q94">{x.q}</p><pre><code>{x.code}</code></pre>
 <div className="act94"><button className="btn main" aria-expanded={open} onClick={()=>show(!open)}>{open?'收起输出':'查看运行结果'}</button><button className="link" onClick={save}>下载程序</button></div>
 {open&&<><pre className="out94">{x.out||'（没有输出）'}</pre><p className="why94">{x.why}</p><small>{x.engine} · {all.ranAt} 实际运行，退出码 {x.exit}{x.vary?' · 每次运行的数字会变':''}{x.lang!=='mysql'&&<><br/>运行命令　{x.cmd}</>}</small></>}</section>
}
export function Next93({D,at,track,stage}){
 const s=track.stages[stage]
 return <><Lab94 at={at}/><Field93 at={at}/><details className="compare93"><summary>{'阶段项目 · '+s.n.replace(/^\d+ /,'')}</summary><p>{s.question}</p><p>{s.d}。</p><p>核对方法　{s.accept}。</p><D to={'/graph/'+at}>查阅原理与关联项目</D></details></>
}

export {useLibrary, Pin,find}
