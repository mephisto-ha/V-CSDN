const React=window.React,{useState,useMemo}=React
const splitLines=text=>text.replace(/\r\n?/g,'\n').split('\n')
function compare(oldText,newText){
 if(oldText===newText)return {plus:0,minus:0,hunks:[]}
 const a=splitLines(oldText),b=splitLines(newText)
 let offset=0,n=a.length,m=b.length
 while(offset<n&&offset<m&&a[offset]===b[offset])offset++
 while(n>offset&&m>offset&&a[n-1]===b[m-1]){n--;m--}
 const N=n-offset,M=m-offset
 if(N+M>11000||N*M>14000000)return {large:true}
 const size=M+1,table=new Uint16Array((N+1)*size)
 for(let i=N-1;i>=0;i--)for(let j=M-1;j>=0;j--){
  const p=i*size+j
  table[p]=a[offset+i]===b[offset+j]?1+table[p+size+1]:Math.max(table[p+1],table[p+size])
 }
 const z=[];let i=0,j=0,plus=0,minus=0
 for(let k=Math.max(offset-2,0);k<offset;k++)z.push([' ',k+1,k+1,a[k]])
 while(i<N||j<M){
  const u=offset+i,v=offset+j,p=i*size+j
  if(i<N&&j<M&&a[u]===b[v]){z.push([' ',u+1,v+1,a[u]]);i++;j++}
  else if(i<N&&(j===M||table[p+size]>=table[p+1])){z.push(['−',u+1,'',a[u]]);i++;minus++}
  else{z.push(['+','',v+1,b[v]]);j++;plus++}
 }
 for(let k=0;k<2&&n+k<a.length;k++)z.push([' ',n+k+1,m+k+1,a[n+k]])
 const hunks=[];let end=-1
 for(let k=0;k<z.length;k++){
  if(z[k][0]===' ')continue
  const start=Math.max(0,k-2),next=Math.min(k+3,z.length)
  if(start>end)hunks.push(z.slice(start,next))
  else hunks.at(-1).push(...z.slice(end,next))
  end=next
 }
 return {hunks,plus,minus}
}
const localDrafts=new Map()
export function Review8({file,line,go,save}){
 const draftId=file.k+'/'+file.f
 function edit(text){if(text===file.data)localDrafts.delete(draftId);else localDrafts.set(draftId,text);setSource(text)}
 const [source,setSource]=useState(()=>localDrafts.get(draftId)??null),[message,alert]=useState(''),[review,show]=useState(false)
 const diff=useMemo(()=>source==null||!review?null:compare(file.data,source),[file.data,source,review])
 const name=file.f.split('/').pop()
 async function importFile(e){
  const f=e.target.files?.[0];if(!f)return
  e.target.value=''
  if(f.size>1000000){alert('请选取小于 1 MB 的文本源码文件。');return}
  try{
   const s=await f.text()
   if(s.includes('\0')||s.includes('\uFFFD')){alert('请使用 UTF-8 文本。');return}
   edit(s);show(true);alert('')
  }catch{alert('文件无法读取。')}
 }
 return <details className="e8-review" onToggle={e=>{if(e.currentTarget.open&&source===null)edit(file.data)}}>
 <summary>代码对比　·　{ name }{source!==null&&source!==file.data?'　· 有本地修改':''}</summary>
 <p>在下方直接修改副本，或选择本机同一文件的另一版本。内容仅在当前页面比对，切换课件后可继续修改。刷新或关闭网页前请下载要保留的版本。</p>
 <div className="e8-tools">
 <label className="e8-upload">选择本机文件<input aria-label="选择对比文件" type="file" onChange={importFile}/></label>
 <button aria-pressed={review} onClick={()=>show(!review)}>{review?'继续编辑':'对比原文件'}</button>
 {source!==null&&source!==file.data&&<button onClick={()=>save(name,source)}>下载修改版</button>}
 <small>{message}</small></div>
 {source!==null&&!review&&<textarea className="e8-draft" aria-label="修改副本" spellCheck={false} wrap="off" value={source} onChange={e=>{edit(e.target.value);alert('')}} ref={el=>{if(el&&!el.dataset.init){el.scrollTop=Math.max(0,(line-3)*22);el.dataset.init=1}}}/>}
 {diff&&(diff.large?<p>两个版本差异过大。请选取相同模块的文件。</p>:!diff.hunks.length?<p>内容相同。对比时统一换行格式。</p>:<><div className="e8-tools"><b>新增 {diff.plus} 行　删除 {diff.minus} 行</b><small>左列为原行号，右列为新行号。仅比较文本，未运行程序。</small></div>
 <div className="e8-diffcode">{diff.hunks.map((block,j)=><div key={j}>{block.map(([op,a,b,l],i)=><div className={op==='+'?'insert8':op==='−'?'remove8':''} key={i}><button disabled={!a} onClick={()=>go(a)}>{a}</button><span>{b}</span>{op}　{l}</div>)}</div>)}</div></>)}
 </details>
}
