const paths=require('./pathways.json'),out=require('./outcomes.json'),papers=require('./design-research.json')
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
const stageArt=['委托与编辑','视觉研究与试排','产品评审与交接']
function rebuild(d,inside){
 const c=d.content,C=c.course
 c.columns.find(x=>x.id==='art').brief='构图、配色与产品界面研究'
 for(const t of C.tracks){
  const route=paths[t.id]
  if(!route||route.steps.length!==t.stages.length)throw Error('路径不匹配 '+t.id)
  t.d=route.goal;t.work=route.work
  t.stages.forEach((s,i)=>{
   const [name,accept]=out[t.id][i]
   s.n=(i+1)+' '+(t.id==='art'?stageArt[i]:name)
   s.d=route.steps[i];s.accept=accept
  })
 }
 for(const [name,goal,steps] of require('./workflows92.json'))for(const [at] of steps){
  const [id,index]=at.split('.'),track=C.tracks.find(t=>t.id===id)
  if(!track?.stages.flatMap(s=>s.l)[Number(index)-1])throw Error('不存在的课号 '+name+at)
 }
 const t=C.tracks.find(t=>t.id==='art')
 t.n='产品设计与写作'
 const keys=t.stages.flatMap(s=>s.l)
 for(const [i,key] of keys.entries()){
  const at='art.'+(i+1),p=papers[at]
  const heads=['研究方法','原论文数据与观察','解释范围','项目中的用法',p.task]
  const toc=heads.map((text,i)=>({text,id:'s'+(i+1),level:2}))
  const table='<div class="tb"><table>'+p.table.map((row,i)=>'<tr>'+row.map(x=>i?'<td>'+esc(x)+'</td>':'<th>'+esc(x)+'</th>').join('')+'</tr>').join('')+'</table></div>'
  const html='<p>'+esc(p.q)+'</p><p><a target="_blank" rel="noreferrer" href="'+p.url+'">'+esc(p.name)+'</a>　'+p.by+' · '+p.loc+'</p>'+[p.method,table,p.bound,p.job,p.fields.join('　·　')].map((s,j)=>'<h2 id="s'+(j+1)+'">'+heads[j]+'</h2>'+(j===1?s:'<p>'+esc(s)+'</p>')).join('')+'<p>'+esc(p.prompt)+'</p>'
  if(key[0]==='@'){
   const id=key.slice(1),item=c.articles.find(x=>x.id===id)
   Object.assign(item,{title:p.title,summary:p.q,heads,tags:[p.topic,p.by,'设计研究'],words:html.replace(/<[^>]+>/g,'').length,cover:null,level:'进阶'})
   d.articles[id]={html,toc,sources:[{n:p.name,u:p.url,l:'论文原文',w:p.loc}],terms:[]}
  }else{
   const unit=inside.units[at];unit.title=p.title
   if(i!==9) unit.tabs=[[p.task,{mode:'paper92',at}]]
   Object.assign(d.lessons[key],{o:p.url,t:p.title,html,toc})
   Object.assign(C.meta[key],{t:p.title,tabCount:unit.tabs.length,w:html.length})
  }
 }
 inside.lit=[]
 for(const [k,x] of Object.entries(C.meta))if(x.t&&/^ch\d+-\d+-/.test(x.t)){
   const title=x.t.includes('match')?'Rust 模式匹配':x.t.includes('trait')?'Rust 特征约束':x.t.includes('message')?'线程间消息传递':x.t
   x.t=d.lessons[k].t=title
 }
}
module.exports=rebuild