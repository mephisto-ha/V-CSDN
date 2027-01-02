// Both the reader and Agent clients consume this catalogue. Edges come from the
// source course order, reused text, project guide or the cross-course syllabus.
const fs=require('node:fs'),path=require('node:path')
const guide=require('./guide.json'),routes=require('./route8.js').routes,studies=require('./design-research.json')
const flows=require('./workflows92.json'),sources=require('./practice93.json')
const clean=s=>String(s||'').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g,' ').trim()
const {questions,pickText,codeExample}=require('./reading93.cjs')
const titles={'dl.22':'注意力评分函数与掩蔽 softmax','dl.25':'Transformer 编码器与解码器的注意力机制','ue.8':'UE4 项目命名规范与版本差异','llm.15':'Datasets 的内存映射与流式读取','llm.17':'面向函数调用的模型微调','llm.20':'智能体的动作与观察循环','llm.24':'函数调用与参数传递','js.2':'JavaScript 的语言特性与运行环境','ml.9':'按配料识别菜系的数据准备','ml.10':'菜系分类模型的比较','ml.18':'CartPole 的状态、动作与奖励','sec.44':'智能体读取外部资料时的权限边界','aiapp.9':'DeepSeek Harness 的计划、技能与执行权限','llm.35':'DeepSeek Harness 的计划、技能与执行权限','python.1':'Python 解释器与脚本的使用场景','python.13':'标准库中的格式化、编码与多线程','python.14':'Python 文档、包索引与标准库查询','sec.31':'应用安全中的评审与工具选型','hw.14':'ESP-IDF 开发环境与首次构建','mlsys.17':'分布式训练的并行方式','mlsys.18':'数据并行与分布式数据并行','mlsys.19':'混合精度与全分片数据并行','mlsys.23':'推理部署与模型压缩','mlsys.26':'压缩流程与模型选型','game.12':'二维关卡的收尾与运行检查','biz.4':'小程序开发的成交价与服务范围'}
function programme(D,inside){
 const c=D.content,C=c.course
 // Keep the former URLs resolvable, exclude unsupported commentary from the published corpus.
 const archived=new Set(c.articles.filter(x=>!D.articles[x.id]?.sources?.length&&!D.articles[x.id]?.files?.length).map(a=>a.id))
 const oldText=fs.readFileSync(path.join(__dirname,'editorial.cjs'),'utf8').split('const rows=')[1].split('.trim()')[0].replaceAll('\x60','').trim().split(/\r?\n/)
 const shortcuts={'case-method':'/l/eng.12','case-effects':'/l/eng.15','prompt-recipes':'/l/aiapp.8'}
 const overrides={structure:'art.1',sentence:'art.2',story:'art.3',htmlcss:'art.9',react:'webdev.21',nextjs:'webdev.22',threejs:'ts.22',fastapi:'pyweb.12',auth:'sec.15',hierarchy:'art.6',a11y:'art.11',type:'art.7',value:'art.5',color:'art.4',taste:'art.11',compose:'art.6'}
 for(const line of oldText){let [id,to]=line.split('|');to=overrides[id]||to;shortcuts['k-'+id]=to.includes('.')?'/l/'+to:'/'+to.replace('-','/')}
 c.redirect93={}
 for(const id of archived){c.redirect93[id]=shortcuts[id]||'/kb';delete D.articles[id]}
 c.articles=c.articles.filter(x=>!archived.has(x.id))
 for(const item of [...Object.values(D.articles),...Object.values(D.lessons)])if(item.html)item.html=item.html.replace(/href="(?:\/a\/|#a-)([^"]+)"/g,(a,k)=>c.redirect93[k]?'href="'+c.redirect93[k]+'"':a)
 const byId=Object.fromEntries(c.articles.map(a=>[a.id,a]))
 const subject={};let last
 for(const line of fs.readFileSync(path.join(__dirname,'questions93.txt'),'utf8').trim().split(/\r?\n/)){
  if(!line.includes('|')){last=subject[line]=[];continue}last.push(line.split('|'))
 }
 const files=new Map(),nodes=[],edges=[],body={},seen=new Map(),checks=[],refs=new Set()
 const add=(a,b,type,label)=>{if(!b||a===b)return;const k=[a,b,type,label].join('|');if(!refs.has(k)){edges.push([a,b,type,label]);refs.add(k)}}
 const ids=new Set()
 for(const t of C.tracks){
  if(subject[t.id]?.length!==t.stages.length)throw Error('检查问题与阶段不符 '+t.id)
  let n=0
  for(const [si,s] of t.stages.entries()){
   const [subjectName,problem]=subject[t.id][si]
   s.subject=subjectName;s.question=problem
   for(const key of s.l){
    const at=t.id+'.'+(++n),isA=key.startsWith('@'),id=isA?key.slice(1):key
    const a=byId[id],meta=isA?a:C.meta[key],b=isA?D.articles[id]:D.lessons[id],g=guide[at],p=studies[at],u=inside.units[at]
    if(!meta||!b||ids.has(at))throw Error('课程缺失或重号 '+at)
    ids.add(at)
    const ref=sources[at]
    if(at==='biz.4'){
     const texts=ref.links.map(([n,url])=>({n,u:url,l:'采购公告原页'}))
     b.sources=texts
     b.html=ref.parts.map(([h,d],i)=>'<h2 id="s'+(i+1)+'">'+h+'</h2><p>'+d+'</p>').join('')+'<p><a href="/l/biz.8">查看成本测算与原始用料表</a></p>'
     a.summary=ref.intro;a.tags=['微信小程序','成交公告','报价'];a.heads=ref.parts.map(x=>x[0]);a.words=clean(b.html).length
     b.toc=a.heads.map((text,i)=>({id:'s'+(i+1),text,level:2}))
    }
    if(titles[at]){if(isA)meta.title=titles[at];else meta.t=b.t=titles[at]}
    const title=clean(isA?meta.title:meta.t)
    const filePaths=(b.files||[]).map(f=>f.path)
    const tabs=(u?.tabs||[]).map(([name,f])=>{let file=inside.pages[f.id];if(f.id&&!file)throw Error('缺少课内文件 '+at+' '+name)
     return [name,file?.f,inside.meta[file?.k||f.k]?.repo].filter(Boolean).join(' ')})
    for(const [,f] of u?.tabs||[]){
     const doc=inside.pages[f.id],repo=inside.meta[doc?.k||f.k]?.repo
     if(!doc?.f||!repo)continue
     const hint=repo+' · '+doc.f
     if(!files.has(hint))files.set(hint,new Set())
     files.get(hint).add(at)
    }
    const heads=[...new Set([...tabs,...filePaths,...(b.toc||[]).map(x=>clean(x.text)),...(a?.heads||[])].filter(Boolean))]
    const owner=C.src[b.s],links=p?[[p.name,p.url]]:g?[]:a?(b.sources||[]).map(x=>[x.n,x.u]):[[owner?.n,b.o||owner?.u]]
    const citation=links.filter(x=>x[0]&&/^https?:\/\//.test(x[1]))
    const origin=p?p.by:g?'项目原件':filePaths.length?'站内示例源码':isA?'编者整理':owner?.n
    const loc=routes[at]?.[0]||p?.q||questions[id]
    if(!loc)throw Error('缺失本课导读 '+at)
    const sample=codeExample(id,b,clean)
    if(filePaths.length&&!sample)throw Error('未定位示例 '+at)
    if(!t.reading)t.reading={}
    if(!p&&!g)t.reading[at]={q:loc,sample:sample?{guide:sample.guide,line:sample.line,ref:sample.ref}:undefined}
    const fragments=String(b.html||'').split(/<\/(?:p|li|h\d|tr|pre|blockquote)>/i).map(clean).filter(x=>x.length>1)
    const plain=sample?.guide||pickText(b.html||'',title,loc,clean)||
     fragments.find(x=>x.length>=20&&x.length<170&&!/手绘|^[-+=@]|课前测验|视频|版权|扫码|还记得|工欲善其事|本页面|disqus|^https?:/.test(x)&&/[\u4e00-\u9fff]/.test(x))||
     (heads.length?'原文目录　'+heads.slice(0,4).join('　/　'):'')
    const extracts=[...fragments,sample?.guide,...(b.files||[]).map(f=>f.path+' '+f.note+' '+clean(f.html)),...Object.values(ref||{}).map(x=>JSON.stringify(x)),...Object.values(p||{}).map(String),g?.[4],...heads].filter(Boolean)
    if(!title||(!extracts.length&&!u))throw Error('空课 '+at)
    if(!seen.has(key)){seen.set(key,at);body[at]=extracts.join('\n')}
    else add(at,seen.get(key),'shared','同一份教材')
    if(n>1)add(t.id+'.'+(n-1),at,'sequence','课表顺序')
    if(g){add(at,g[2],'theory','关联原理');add(at,g[3],'case','关联案例')}
    const row={at,id,canonical:seen.get(key),tid:t.id,si,track:t.n,stack:g?.[0]||t.n,topic:g?.[1]||p?.topic||title,stage:subjectName,title,question:loc,abstract:g?.[4]||p?.method||ref?.intro||plain,origin,links:citation.slice(0,5),heads,kind:p?'study':g?'case':filePaths.length?'code':'text'}
    row.lines=sample?[sample.line]:[]
    if(sample)row.links.push(['对照文档 · '+sample.ref[0],sample.ref[1]])
    if(at==='ue.8'){
     const ue=['Epic Games · UE5 资产命名建议','https://dev.epicgames.com/documentation/en-us/unreal-engine/recommended-asset-naming-conventions-in-unreal-engine-projects']
     row.links=[[ue[0],ue[1]],...row.links.map(([,url])=>['Allar 规范 · 本地快照为 UE4',url])]
     row.abstract='本地快照注明适用于 UE4。对照 Epic 的 UE5 建议，检查资产的类型前缀、名称、描述和可选变体。'
     t.reading[at].sample={guide:row.abstract,ref:ue}
    }
    if(u)for(const [label,z,line] of routes[at].slice(1)){
      const v=inside.pages[u.tabs[z]?.[1]?.id]
      if(!v?.data||v.mode!=='code'||!Number.isInteger(line))continue
      const s=v.data.split('\n')[line-1]
      if(s===undefined)throw Error('不存在的代码行 '+at+' '+line)
      if(s.trim()) row.lines.push({label,path:v.f,n:line,s:s.trim().slice(0,210)})
    }
    if(u&&!row.links.length)for(const [,tab] of u.tabs){
      const h=inside.meta[inside.pages[tab.id]?.k||tab.k]
      if(h?.url&&h.repo&&!row.links.some(x=>x[1]===h.url))row.links.push([h.repo,h.url])
    }
    if(u&&row.lines.length)body[seen.get(key)]+='\n'+row.lines.map(x=>x.s).join('\n')
    if(ref)for(const [n,url] of ref.links)if(!row.links.some(x=>x[1]===url))row.links.push([n,url])
    nodes.push(row)
    checks.push([at,seen.get(key),title,origin,row.links.length,filePaths.length+tabs.length,heads.length,body[seen.get(key)].length,(owner?.mt?'上游机译':owner?.en?'英文原文':filePaths.length?'站内示例，另有对照文档':p?'研究解读':g?'原件与课程说明':citation.length?'有出处，待内容复审':'需核查出处'),row.question,row.abstract,row.links.map(x=>x[1]).join(' '),row.lines.map(x=>x.path+' L'+x.n).join(' ')])
   }
  }
 }
 const pairs=new Set()
 for(const [file,uses] of files)if(uses.size>1&&uses.size<=12){
  for(const a of uses)for(const b of uses)if(a<b&&!pairs.has(a+'|'+b)){add(a,b,'file',file);pairs.add(a+'|'+b)}
 }
 for(const [name,,steps] of flows)steps.forEach(([at],i)=>{if(i)add(steps[i-1][0],at,'workflow',name)})
 for(const [at,v] of Object.entries(sources)){if(!ids.has(at))throw Error(at);for(const x of v.more||[])add(at,x,'practice','行业资料')}
 // Pairs are deliberately selected. A shared section name alone does not
 // make every item in two different modules related.
 const cross=[
  ['串口','c.28','hw.17'],['变量作用域','cpp.4','rust.9'],
  ['内存管理','c.15','csbase.4','python.15'],['事件循环','js.24','csbase.11'],
  ['Promise','js.26','anim.14'],['FastAPI','python.16','webdev.23'],
  ['Docker','linux.28','pyweb.16','eng.19'],['HTTP','app.7','csbase.7','webdev.18'],
  ['事务','eng.18','db.8','db.5'],['并发','java.23','rust.26'],
  ['分词','ml.14','llm.9','llm.38'],['梯度下降','dl.2','mathai.10','mathai.11','mathai.12'],
  ['张量','dl.14','mathai.4','mlsys.20'],['注意力机制','dl.25','llm.37'],
  ['线性回归','dl.3','ml.6','ml.22'],['反向传播','dl.11','mathai.6','ml.22'],
  ['神经网络','mlsys.6','dl.17','dl.20'],['RAG','aiapp.16','llm.32']
 ]
 for(const [term,at,...others] of cross){
  for(const key of [at,...others]){
   const x=nodes.find(v=>v.at===key)
   if(!x||![x.title,x.topic,x.stage,...x.heads].some(t=>t.toLowerCase().includes(term.toLowerCase())))throw Error('术语需要复核 '+term+' '+key)
  }
  for(const other of others)add(at,other,'concept',term)
 }
 for(const [a,b] of edges)if(!ids.has(a)||!ids.has(b))throw Error('无效关联 '+a+' '+b)
 for(const at of ids)if(!edges.some(([a,b])=>a===at||b===at))throw Error('孤立课号 '+at)
 const sample=JSON.parse(inside.retail.rows).filter(x=>x[5].startsWith('2010-12-01'))
 const amount=sample.reduce((n,x)=>n+x[8],0)
 if(sample.length!==3108||amount!==586355600)throw Error("复算失败，请检查 Online Retail 原始金额或版本")
 const retail={rows:sample.filter(x=>[2,143,156].includes(x[0])),lines:sample.length,amount}
 return {catalogue:{nodes,edges,retail,network:require('./concepts94.cjs').relate(require('./concepts94.cjs')(c.terms,nodes),c.terms,body),archived:[...archived]},passages:body,checks}
}
module.exports=programme