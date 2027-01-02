import papers from './design-research.json'
import guide from './guide.json'
import {routes} from './route8.js'
import {db} from './data.js'
import {saveNote} from './store.js'
const React=window.React
export const sequence=Object.keys(guide)
export function info(at){
 const g=guide[at]
 if(!g)return null
 const [stack,concept,theory,next,analysis]=g
 const [question,...steps]=routes[at];const i=db.units[at]?.tabs.findIndex(([,t])=>t.mode==='modern');if(i>=0){steps.splice(0,steps.length,[db.units[at].tabs[i][0],i])}
 return {stack,concept,theory,next,analysis,question,steps}
}
function locate(at,n,loc){
 try{sessionStorage.setItem('vc8jump',JSON.stringify({at,n,loc}))}catch{}
 location.hash='l-'+at
}
export function TheoryUse({at,D}){
 const sources=sequence.filter(k=>guide[k][2]===at)
 if(!sources.length)return null
 return <div className="use11"><b>项目应用</b>{sources.map(k=><D key={k} to={'/l/'+k}>{guide[k][0]}　{routes[k][0]}</D>)}</div>
}
export function ReviewPoint({at,D,inLesson=false,go,labels,compact}){
 const g=info(at)
 if(!g)return null
 return <div className="point11">
 {!compact&&<p>{g.analysis}</p>}
 <div className="loc11">{g.steps.map(([title,n,loc],i)=><button key={i} onClick={()=>inLesson?go(n,loc):locate(at,n,loc)}>{title}{typeof loc==='number'?' · L'+loc:''}</button>)}</div>
 {!compact&&<div className="go11"><D to={'/l/'+g.theory}>原理　{labels?.[g.theory]||g.concept}</D><D to={'/l/'+g.next}>相关案例　{labels?.[g.next]||db.units[g.next]?.title||g.next}</D></div>}
 </div>
}
export function LessonPoint({at,D,go}){
 const g=info(at)
 if(!g)return null
 return <details className="study11 lesson11"><summary>{g.stack}　·　{g.concept}　<span>原件定位</span></summary><ReviewPoint at={at} D={D} go={go} inLesson/></details>
}
