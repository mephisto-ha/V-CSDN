
import {VisualEvidence} from './visual-research.jsx'
import papers from './design-research.json'
import paths from './pathways.json'
import results from './outcomes.json'
import {saveNote,saveFile} from './store.js'
import {Interfaces,Modern} from './modern.jsx'
const React=window.React
const {useState}=React
export function TrackPlan({D,t}){
 const path=paths[t.id], sequence=t.stages
 return <section className="plan92"><div><b>主线项目</b><h2>{path.work}</h2></div>
 <ol>{sequence.map((s,i)=>{
 const start=sequence.slice(0,i).reduce((x,r)=>x+r.l.length,1),end=start+s.l.length-1
 return <li key={i}><D to={'/l/'+t.id+'.'+start}><small>第 {start}{end===start?'':'–'+end} 课</small><strong>{s.n.replace(/^\d+ /,'')}</strong></D><span>{s.question}<small>{s.d}。</small></span></li>
 })}</ol></section>
}
export function StageHead({t,i}){
 const [name,accept]=results[t.id][i],prev=results[t.id][i-1]
 return <div className="stage92">{prev&&<span>沿用　{prev[0]}</span>}<span>验收　{accept}。</span></div>
}
export function Evidence({at,D}){
 const p=papers[at],k='vcsdn9:research:'+at
 const brief=[p.title,p.q,'## 项目审查',...p.fields.map(f=>'- '+f),p.prompt,'## 研究依据',p.name,p.url,p.loc,p.bound].join('\n\n')
 return <article className="paper92">
 <div className="pre92"><D to="/learn/art">产品设计与写作</D>　/　第 {at.slice(4)} 课</div>
 <h1>{p.title}</h1><p className="q92">{p.q}</p>
 <div className="cite92"><small>{p.by}　·　{p.loc}</small><a href={p.url} target="_blank" rel="noreferrer">{p.name} ↗</a></div>
 <VisualEvidence key={at} at={at}/><h2>研究怎样做</h2><p>{p.method}</p>
 <div className="mat92"><table><thead><tr>{p.table[0].map((s,i)=><th key={i}>{s}</th>)}</tr></thead><tbody>{p.table.slice(1).map((row,i)=><tr key={i}>{row.map((s,j)=><td key={j}>{s}</td>)}</tr>)}</tbody></table></div>
 <p>{p.bound}</p><h2>用在项目里</h2><p>{p.job}</p>
 {at==='art.10'&&<p><button className="link" onClick={()=>document.querySelector('.ls-m .e8')?.scrollIntoView({block:'start'})}>查看下方 OpenSCAD 源文件 ↓</button></p>}
 {['art.9','art.6','art.5','art.7'].includes(at)?<Interfaces D={D} initial={['art.5','art.7'].includes(at)?1:0}/>:['art.4','art.11'].includes(at)?<Modern D={D} initial={at==='art.4'?4:0}/>:<div className="links92">{at==='art.10'?<D to="/l/hw.31">外壳与板框的联动 ›</D>:<><D to="/l/art.9">看板原图与入口代码 ›</D><D to="/design">设计委托与品牌资料 ›</D></>}</div>}
 <details className="record92"><summary>{p.task} · 交接参考</summary><ul>{p.fields.map(f=><li key={f}>{f}</li>)}</ul><p>{p.prompt}</p><button className="link" onClick={()=>saveFile(p.task+'.md',brief,'text/markdown')}>下载审查依据</button></details>
 </article>
}
export function FocusMap({tracks,D}){
 const [key,pick]=useState('hw')
 const current=tracks.find(t=>t.id===key)
 return <><section className="map92"><div className="mapbar92"><label>课程路径　<select aria-label="选择课程方向" value={key} onChange={e=>pick(e.target.value)}>{tracks.map(t=><option key={t.id} value={t.id}>{t.n}</option>)}</select></label><D to={'/learn/'+key}>查看完整课表 ›</D></div>
 <h2>{current.work}</h2><p>{current.d}</p>
 <ol>{current.stages.map((s,i)=>{const start=current.stages.slice(0,i).reduce((n,x)=>n+x.l.length,1)
 return <li key={i}><D to={'/l/'+key+'.'+start}><span>{String(i+1).padStart(2,'0')}</span>{results[key][i][0]}</D></li>})}</ol>
 </section></>
}