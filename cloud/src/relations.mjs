// Keep private and team relationships strictly scoped to the readable space.
const norm=v=>String(v||'').normalize('NFKC').trim().toLowerCase().replace(/\.md$/i,'')
export function extract(body=''){
 const seen=new Set(),out=[]
 function add(kind,v){
  try{v=decodeURIComponent(v)}catch{}
  const term=norm(v);if(!term||term.length>180||seen.has(kind+':'+term)||out.length>=96)return
  seen.add(kind+':'+term);out.push({kind,term})
 }
 const md=body.replace(/^\s*(```|~~~)[^\n]*\n[\s\S]*?^\s*\1\s*$/gm,' ').replace(/\x60[^\x60\n]+\x60/g,' ')
 for(const m of md.matchAll(/\[\[([^\]|#\n]+)(?:[|#][^\]\n]*)?\]\]/g))add('link',m[1])
 for(const m of md.matchAll(/\]\(\s*<?(?![a-z]+:|\/|#)([^)\n#>]+?)(?:#[^)\n>]*)?>?\s*\)/gi)){
  const val=m[1].trim();if(!/\.[a-z0-9]{1,9}$/i.test(val)||/\.md$/i.test(val))add('link',val)
 }
 for(const m of md.matchAll(/(?:^|\s)#([\p{L}\p{N}][\p{L}\p{N}_/-]{0,60})/gu))add('tag',m[1])
 for(const m of md.matchAll(/(?:#l-|\b(?:course|lesson):|课号[：:\s]+)([a-z]{1,18}\.\d{1,3})\b/gi))add('course',m[1])
 return out
}
export function network(rows,{focus,pageIds}={}){
 const names=new Map(),tags=new Map(),edges=[],unresolved=[],used=new Set(),primary=pageIds&&new Set(pageIds)
 const visible=id=>!primary||primary.has(id)||focus===id
 function alias(x,d){if(!x)return;let ids=names.get(x)||new Set();ids.add(d.id);names.set(x,ids)}
 for(const d of rows){
  const path=norm(d.path||d.source?.path)
  alias(norm(d.title),d);if(path){alias(path,d);alias(path.split('/').pop(),d)}
 }
 function edge(from,to,type,label){
  if(from===to||!visible(from)&&!visible(to))return
  const k=JSON.stringify([from,to,type,label])
  if(!used.has(k)){edges.push({from,to,type,label});used.add(k)}
 }
 function group(kind,term,id){
  const k=kind+':'+term
  if(!tags.has(k))tags.set(k,{kind,label:term,ids:new Set()})
  tags.get(k).ids.add(id)
 }
 for(const d of rows){
  if(d.source?.at)group('course',norm(d.source.at),d.id)
  for(const {kind,term} of d.terms||extract(d.body)){
   if(kind==='tag'||kind==='course'){group(kind,term,d.id);continue}
   if(kind!=='link')continue
   const stack=norm(d.path||d.source?.path).split('/').slice(0,-1)
   for(const a of term.split('/'))if(a==='..')stack.pop();else if(a!=='.')stack.push(a)
   const ids=names.get(stack.join('/'))||names.get(term)||(!term.includes('/')&&names.get(term.split('/').pop()))
   if(ids?.size===1)edge(d.id,[...ids][0],'link',term)
   else if(visible(d.id))unresolved.push({from:d.id,target:term,reason:ids?'同名':'未匹配'})
  }
 }
 const groups=[]
 for(const {kind,label,ids} of tags.values()){
  if(ids.size<2)continue
  const list=[...ids]
  if(!list.some(visible))continue
  if(list.length<=12){
   list.forEach((a,i)=>list.slice(i+1).forEach(b=>edge(a,b,kind,label)))
  }else groups.push({kind,label,ids:list})
 }
 const keep=new Set(primary||[])
 if(focus)keep.add(focus)
 for(const x of edges){keep.add(x.from);keep.add(x.to)}
 for(const x of groups)for(const id of x.ids)keep.add(id)
 return {nodes:rows.filter(d=>!primary||keep.has(d.id)).map(d=>({id:d.id,title:d.title,version:d.version||1,at:d.source?.at||undefined})),edges,groups,unresolved}
}
export async function graph(db,spaces,sid,page=0,focus=''){
 if(!spaces.some(s=>s.id===sid))return null
 const n=300
 const rows=(await db.prepare("SELECT d.id,d.title,d.version,json_extract(d.source,'$.path') path,json_extract(d.source,'$.at') at,(SELECT json_group_array(json_object('kind',g.kind,'term',g.term)) FROM graph_terms g WHERE g.doc=d.id) terms FROM docs d WHERE d.space_id=? AND d.version>0 AND d.deleted IS NULL ORDER BY d.updated DESC,d.id").bind(sid).all()).results
 const pageIds=rows.slice(page*n,page*n+n).map(d=>d.id)
 const active=focus&&rows.some(r=>r.id===focus)?focus:null
 return {...network(rows.map(d=>({...d,source:{at:d.at},terms:JSON.parse(d.terms||'[]')})),{pageIds,focus:active}),page,more:rows.length>(page+1)*n,total:rows.length,pageIds}
}
