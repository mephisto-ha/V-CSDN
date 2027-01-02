const React=window.React
const modern=s=>window.__MODERN?.[s]||'assets/modern/'+s
const palette=['#00A6ED','#0074BA','#F9C23C','#FF6723']
function Measure(){
 const [ratios,show]=React.useState(null)
 function sample(e){
  try{
   const cv=document.createElement('canvas')
   cv.width=cv.height=512
   const g=cv.getContext('2d')
   g.drawImage(e.currentTarget,0,0,512,512)
   const b=g.getImageData(0,0,512,512).data
   const colors=palette.map(x=>parseInt(x.slice(1),16)), counts=colors.map(()=>0)
   for(let i=0;i<b.length;i+=4){
    if(b[i+3]!==255)continue
    const ix=colors.indexOf((b[i]<<16)+(b[i+1]<<8)+b[i+2])
    if(ix>=0)counts[ix]++
   }
   const total=counts.reduce((a,x)=>a+x,0)
   show(counts.every(n=>n>0)?counts.map(n=>n/total):false)
  }catch{show(false)}
 }
 return <figure className="measure92"><div className="svg92"><img onLoad={sample} onError={()=>show(false)} src={modern('shopping_bags_flat.svg')} alt="微软 Fluent 购物袋平面版"/><small>Fluent Emoji · Flat</small></div>
 <div><b>等宽排列</b><div className="bands92">{palette.map(c=><i key={c} style={{background:c,flex:1}}/>)}</div>
 {ratios?<><b>按图中纯色面积排列</b><div className="bands92">{palette.map((c,i)=><i key={c} style={{background:c,flex:ratios[i]}}/>)}</div>
 <div className="ratio92">{palette.map((c,i)=><small key={c}><i style={{background:c}}/>{c} <strong>{(100*ratios[i]).toFixed(1)}%</strong></small>)}</div>
 <p>右侧橙色提手只占这四种纯色的 {(100*ratios[3]).toFixed(1)}%。等宽色条给它留了四分之一。回到原图看，橙色沿着黄袋开口弯折，左端被蓝袋挡住。放大橙色面积会改变两个袋子的前后关系吗？</p>
 <details><summary>本站怎样测量这张图</summary>浏览器将原 SVG 绘制到 512 × 512 的透明画布。只数与这四个色号完全相同的不透明像素，分母为四组像素总数。忽略透明背景与抗锯齿过渡色。结果受渲染器和取整影响。论文没有测过这张图。</details></>:<p>{ratios===false?'此环境无法读取图像像素。请对照左侧原图看各色块的位置。':'正在读取原始 SVG…'}</p>}</div></figure>
}
function Exposure(){
 const [mode,set]=React.useState(0),[ready,loaded]=React.useState(false)
 React.useEffect(()=>{if(mode===1){const id=setTimeout(()=>set(2),5000);return()=>clearTimeout(id)}},[mode])
 return <div className="expose92"><p>看板首屏观察　·　shadcn/ui 官方示例</p>
 <div className="view92"><img style={{visibility:mode===1||mode===3?'visible':'hidden'}} src={modern('ui-dashboard-light.png')} onLoad={()=>loaded(true)} alt="经营看板原图"/>
 {(mode===0||mode===2)&&<div><p>{mode===0?'请一位没看过这张图的同事观察首屏。图片五秒后收起。':'请对方复述刚才看到的金额。能说出它对应的时间范围吗？'}</p><button className="btn" disabled={!ready} onClick={()=>set(mode===0?1:3)}>{mode===0?'展示五秒':'对照原图'}</button></div>}</div>
 {mode>0&&<button className="link" onClick={()=>set(0)}>重置</button>}<small>本站的观察方法只记录口头回答。未采集眼动数据，无法据此判断视线轨迹。</small></div>
}
export function VisualEvidence({at}){
 if(at==='art.4')return <Measure/>
 if(at==='art.6')return <Exposure/>
 if(at==='art.9'||at==='art.5'||at==='art.7')return <figure className="shot92"><img alt="shadcn/ui 官方页面示例" src={modern(at==='art.9'?'ui-dashboard-light.png':'ui-tasks-light.png')}/><figcaption>shadcn/ui　·　{at==='art.9'?'经营看板':'任务列表'}　<a href="#sample" onClick={e=>{e.preventDefault();document.querySelector('.paper92 .product10')?.scrollIntoView({block:'center'})}}>对照原图与入口代码 ↓</a></figcaption></figure>
 return null
}