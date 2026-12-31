import db from './inside8.json'
import {routes} from './route8.js'
const React=window.React,{useState,useRef,useLayoutEffect}=React
export function Read8({file,loc}){
 const root=useRef(null),[q,find]=useState(''),[num,set]=useState(-1),[total,count]=useState(0),[position,move]=useState('')
 const heads=file.headings||[]
 function jump(i){
  let el=root.current?.querySelectorAll('h1,h2,h3,h4,h5')[i]
  if(el){move(String(i));el.scrollIntoView({block:'start'});el.classList.add('target8');setTimeout(()=>el.classList.remove('target8'),2400)}
 }

 useLayoutEffect(()=>{
  const box=root.current
  box.innerHTML=file.data
  const s=q.trim();if(!s){count(0);set(-1);return}
  const nodes=[],walker=document.createTreeWalker(box,NodeFilter.SHOW_TEXT)
  while(walker.nextNode())nodes.push(walker.currentNode)
  let n=0
  for(const node of nodes){
   const text=node.nodeValue,fragment=document.createDocumentFragment()
   let i=0,j;const low=text.toLowerCase()
   if(!low.includes(s.toLowerCase()))continue
   while((j=low.indexOf(s.toLowerCase(),i))>=0&&n<1200){
    fragment.append(text.slice(i,j));let m=document.createElement('mark');m.textContent=text.slice(j,j+s.length);fragment.append(m);i=j+s.length;n++
   }
   fragment.append(text.slice(i));node.replaceWith(fragment)
  }
  set(-1);count(n)
 },[q,file.data])
 useLayoutEffect(()=>{if(typeof loc==='string')jump(heads.indexOf(loc))},[file,loc])
 function next(){if(total){let idx=(num+1)%total;set(idx);root.current.querySelectorAll('mark')[idx]?.scrollIntoView({block:'center'})}}
 return <><div className="e8-tools toc8">
 {heads.length>1&&<select aria-label="原文章节" value={position} onChange={e=>jump(+e.target.value)}><option value="" disabled>原文目录 · {heads.length} 节</option>{heads.map((s,i)=><option key={i} value={i}>{s}</option>)}</select>}
 <input type="search" placeholder="在原文中查找" aria-label="搜索原文" value={q} onChange={e=>find(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')next()}}/>
 {!!q&&<><small>{num>=0?num+1+' / ':''}{total}{total===1200?'+':''} 处</small><button onClick={next} disabled={!total}>下一处</button></>}
 <button onClick={()=>root.current.closest(".e8").scrollIntoView({block:"start"})}>回到课首 ↑</button></div><div className="e8-md" ref={root}/></>
}
const filesOf={
 research:['研究记录','文献或数据版本','复现条件与结果','当前证据还不足以支持哪些结论'],
 hw:['硬件改版说明','手头已有的板卡与器件','需修改的位号、接口和机械尺寸','上电前检查及实测结果'],
 eng:['变更说明','受影响的业务和订单状态','需要同步修改的代码与文档','回归结果与回滚条件'],
 biz:['项目报价底稿','客户交付范围与不包含的内容','单价依据、工时与成本','验收方式与结算条件'],
 sec:['维护记录','授权范围与资产版本','需要审批的变更及负责人','验证结果与恢复措施'],
 llm:['训练记录','数据集、模型版本与硬件','本次修改的参数','基线与本次评测结果'],
 aiapp:['知识库与智能体设计','用户可以查阅的数据范围','每个组件的输入、输出和审批点','答错、越权或未命中时的处理'],
 mlsys:['推理评测报告','硬件配置、服务版本与并发数','首字延迟、吞吐与失败请求','单位成本和扩容依据'],
 game:['版本更新记录','玩家能观察到的变化','涉及的场景、脚本和素材','试玩反馈和已知问题'],
 art:['作品说明','受众与展现媒介','引用的作品、段落或构图细节','与初稿相比保留或删改了什么']
}
export function Project8({at,n,save,go}){
 const key=at==='art.10'?'hw':at.split('.')[0],model=filesOf[key],id='vcsdn8:project:'+key
 const [data,set]=useState(()=>{try{return JSON.parse(localStorage.getItem(id))||{}}catch{return {}}}),[msg,note]=useState('')
 const u=db.units[at],tab=u.tabs[n],file={...db.pages[tab[1].id],...tab[1]},repo=db.meta[file.k]
 function change(name,val){const d={...data,[name]:val};set(d);try{localStorage.setItem(id,JSON.stringify(d));note('已保存到当前浏览器')}catch{note('当前浏览器不能保存。请直接导出。')}}
 function record(){
 const label=document.querySelector('.e8-code .now8')?.getAttribute('data-row')
 const sec=document.querySelector('.e8 .toc8 select')?.selectedOptions[0]?.text
 const extra=sec&&!sec.startsWith('原文目录')?' · '+sec:''
 const item=[u.title,tab[0],repo?.repo,file.f,label?'L'+label:'',repo?.commit?.slice(0,8)||repo?.ref].filter(Boolean).join(' / ')+extra
 const url=repo&&repo.commit&&file.f?'https://github.com/'+repo.repo+'/blob/'+repo.commit+'/'+file.f+(label?'#L'+label:''):repo?.url
 const line=item+(url?'  '+url:'')+'  #l-'+at
 if((data.refs||[]).some(v=>(v.line||v)===line)){note('已在本项目的引用记录中');return}
 change('refs',[...(data.refs||[]),{at,n,loc:label?+label:extra?sec:0,line,item}])
 }
 function back(x){
 if(!x.at)return
 if(at===x.at){go(x.n,x.loc);return}
 try{sessionStorage.setItem('vc8jump',JSON.stringify(x));location.hash='l-'+x.at}catch{location.hash='l-'+x.at}
 }
 const exp=()=>save((data.name||model[0]).replace(/[^\w\u4e00-\u9fff-]/g,'_')+'.md','# '+(data.name||model[0])+'\n\n'+model.slice(1).map((s,i)=>'## '+s+'\n\n'+(data[i]||'')+'\n\n').join('')+'## 参考位置\n\n'+(data.refs||[]).map(s=>'- '+(s.line||s)).join('\n'))
 return <details className="e8-notes"><summary>我的项目 · {model[0]}</summary><div className="e8-tools"><input aria-label="项目名" value={data.name||''} placeholder="项目名称" onChange={e=>change('name',e.target.value)}/><button onClick={record}>引用当前文件或位置</button><button onClick={exp}>导出 Markdown</button><small role="status">{msg||'同一方向各课共用这份记录，只保存在本机。'}</small></div>
 {model.slice(1).map((s,i)=><label key={s}>{s}<textarea rows={3} value={data[i]||''} onChange={e=>change(i,e.target.value)}/></label>)}
 {(data.refs||[]).map((x,i)=><p key={i}>{x.item?<button onClick={()=>back(x)}>{x.item} ›</button>:x}<button onClick={()=>change('refs',data.refs.filter((_,j)=>i!==j))}>移除引用</button></p>)}</details>
}
export function Trail8({at,go}){
 const path=routes[at];if(!path)return null
 return <div className="e8-trail"><b>{path[0]}</b><div>{path.slice(1).map(([title,n,loc],i)=><button key={i} onClick={()=>go(n,loc)}>{title}</button>)}</div></div>
}
