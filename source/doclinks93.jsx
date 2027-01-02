import {network} from '../cloud/src/relations.mjs'
import {useApi} from './api.js'
import {saveFile} from './store.js'
import {Force94} from './force94.jsx'
const React=window.React,{useState:S,useMemo:M}=React
export function Graph({rows,space,D,page=0}){
 const [open,toggle]=S(false),[focus,change]=S(''),[vault,set]=S(null),[msg,say]=S('')
 const [busy,reading]=S(false)
 const q=useApi(space&&open?'graph?space='+encodeURIComponent(space)+'&page='+page+'&focus='+encodeURIComponent(focus):null,[open,rows])
 const g=M(()=>!open?null:space?q.data:network(vault||rows||[]),[rows,vault,space,open,q.data])
 const names=M(()=>Object.fromEntries((g?.nodes||[]).map(x=>[x.id,x])),[g])
 const current=names[focus]||names[g?.edges[0]?.from]||g?.nodes[0]
 const edges=(g?.edges||[]).filter(e=>e.from===current?.id||e.to===current?.id)
 const gt=(g?.groups||[]).filter(x=>x.ids.includes(current?.id))
 const relations=edges.map(e=>{const incoming=e.to===current.id,id=incoming?e.from:e.to;return {id,incoming,title:names[id]?.title||id,hint:e.type==='tag'?'#'+e.label:e.type==='course'?'同课 · '+e.label:incoming?'被引用':'引用'}})
 for(const group of gt)for(const id of group.ids)if(id!==current.id)relations.push({id,hint:(group.kind==='tag'?'#':'同课 · ')+group.label,title:names[id]?.title||id})
 const link=id=>vault?<button className="link" onClick={()=>change(id)}>{names[id]?.title}</button>:<D to={'/kb/'+(space?'doc-':'private-')+id}>{names[id]?.title}</D>
 const read=async files=>{
  reading(true);say("正在读取所选文件夹…")
  const notes=[];let bytes=0,skipped=0
  try{
   for(const f of files){
    const path=f.webkitRelativePath.split('/').slice(1).join('/')||f.name
    if(!/\.md$/i.test(path)||path.split('/').some(x=>x.startsWith('.')||/^(node_modules|dist|build|vendor|private|secrets)$/i.test(x)))continue
    if(f.size>400000||bytes+f.size>40e6){skipped++;continue}
    bytes+=f.size
    const body=await f.text(),title=body.match(/^#\s+(.+)$/m)?.[1]||f.name.slice(0,-3)
    notes.push({id:path,title,body,path})
   }
   change('');set(notes.length?notes:null);say(notes.length?'已在内存里打开 '+notes.length+' 篇'+(skipped?'，跳过超出大小限制的 '+skipped+' 篇':''):'未找到可读取的 Markdown 文件')
  }catch{say('无法读取该文件夹。可在本机用 vcsdn.cmd vault 打开。')}finally{reading(false)}
 }
 const active=vault?.find(x=>x.id===current?.id)
 return <details className="bizgraph docs93" onToggle={e=>toggle(e.currentTarget.open)}><summary>知识网络{!space?'与 Obsidian 文件夹':''}</summary>
 {!space&&<div className="bar9"><label className="btn file9">打开本地文件夹<input disabled={busy} type="file" webkitdirectory="" multiple onChange={e=>{read([...e.target.files]);e.target.value=''}}/></label>{!busy&&vault&&<button className="link" onClick={()=>{change('');set(null);say('')}}>返回本机资料</button>}<small>仅在当前页读取 Markdown，不导入、不上传。单篇 400 KB，合计 40 MB。</small></div>}
 {msg&&<p role="status">{msg}</p>}{q.error&&<p>{q.error}</p>}
 {!busy&&g&&current&&<><div className="bar9"><select aria-label="当前节点" value={current.id} onChange={e=>change(e.target.value)}>{g.nodes.map(n=><option value={n.id} key={n.id}>{n.title}{vault?'　'+n.id:''}</option>)}</select>
 <small>{g.total||g.nodes.length} 篇 · 当前资料有 {relations.length} 条关联</small>
 <button className="link" onClick={()=>saveFile('relations.json',JSON.stringify(g,null,2),'application/json')}>导出关系 JSON</button></div>
 <DocumentGraph g={g} current={current} change={change}/>
 <div className="biznode"><strong>{link(current.id)}{current.at&&<D to={'/graph/'+current.at}>　查看课程 {current.at}</D>}</strong><div>
 {relations.map((r,i)=><div className="bizrow" key={i}><small>{r.hint}</small>{link(r.id)}<button className="link" onClick={()=>change(r.id)}>展开</button></div>)}
 {!relations.length&&<small>可通过 [[笔记名]]、相对路径、共同的 #标签 或课程出处建立关联。</small>}</div></div>
 {active&&<details><summary>查看原文　{active.path}</summary><pre style={{whiteSpace:'pre-wrap',maxHeight:420,overflow:'auto'}}>{active.body}</pre></details>}
 {g.unresolved.filter(x=>x.from===current.id).map((x,i)=><p key={i}>{x.reason} · {x.target}</p>)}</>}
 {!busy&&g&&!g.nodes.length&&<p>可以直接打开 Obsidian 文件夹，或从课程资料页收藏条目。</p>}
 </details>
}
function DocumentGraph({g,current,change}){
 const large=g.nodes.length>800
 const net=M(()=>{
  const rows=g.nodes,ids=new Set(rows.map(x=>x.id))
  const links=g.edges.map(e=>[e.from,e.to]).filter(([a,b])=>ids.has(a)&&ids.has(b))
  const nodes=rows.map(x=>({id:x.id,label:x.title,g:x.at?4:0,kind:'term'}))
  g.groups.forEach((item,i)=>{
   const id='@taggroup:'+i
   nodes.push({id,label:(item.kind==='tag'?'#':'课号 ')+item.label,g:1,kind:'term',members:item.ids})
   for(const k of item.ids)if(ids.has(k))links.push([k,id])
  })
  if(!large)return {nodes,links}
  const visible=new Set([current.id])
  for(const [a,b] of links)if(a===current.id||b===current.id)visible.add(a===current.id?b:a)
  const part=new Set([...visible].slice(0,800))
  return {nodes:nodes.filter(x=>part.has(x.id)),links:links.filter(([a,b])=>part.has(a)&&part.has(b))}
 },[g,large?current.id:''])
 if(!g.edges.length&&!g.groups.length&&g.nodes.length<2)return null
 return <>{large&&<small>当前文档的直接关联，画布最多显示 800 个节点。完整关系可导出。</small>}<Force94 net={net} sel={current.id} caption="文档网络" onPick={id=>{const item=net.nodes.find(v=>v.id===id);change(item?.members?.find(k=>k!==current.id)||id)}}/></>
}
