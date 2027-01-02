import {briefs} from './practice.js'
import pico from '../assets/samples/pico/hello_adc.c'
import esp from '../assets/samples/esp/oneshot_read_main.c'
const React=window.React,{useState:S}=React
const cards=[['B300 SXM6',288,9.50],['HGX B200',180,7.69],['HGX H100',80,4.59],['HGX A100',80,3.19]]
function Adc(){
 const [chip,set]=S(0),[n,num]=S('2048'),[v,volts]=S('3.3')
 const data=chip?esp:pico
 return <section><div className="bar9"><button className="btn" aria-pressed={!chip} onClick={()=>set(0)}>Raspberry Pi Pico</button><button className="btn" aria-pressed={!!chip} onClick={()=>set(1)}>ESP-IDF 5.5.1</button></div>
 <pre className="src10">{data.split('\n').map((l,i)=><span className={(chip?[96,99,104,107]:[19,21,25,26,27]).includes(i+1)?'focus10':''} key={i}>{String(i+1).padStart(3,' ')}　{l+'\n'}</span>)}</pre>
 {chip?<p>第 96 行取原始码，第 99 行在校准可用时转换为毫伏。请检查两个调用之间的条件。</p>:<div className="bar9"><label>12 位原始码 <input type="number" min="0" max="4095" value={n} onChange={e=>num(e.target.value)}/></label><label>假设参考电压 V <input type="number" step=".01" value={v} onChange={e=>volts(e.target.value)}/></label><b>{n!==''&&+n>=0&&+n<=4095&&Number.isInteger(+n)&&+v>0&&+v<100?(+n*v/4096).toFixed(4)+' V（公式换算）':'检查读数范围'}</b></div>}</section>
}
function Rates({onResult}){
 const [i,set]=S(2),[hours,h]=S(''),[count,n]=S('')
 const net=cards[i][2]*8*Number(hours),ok=hours>0&&count>0&&Number.isInteger(+count)&&Number.isFinite(net)
 const text=ok?cards[i][0]+' × 8 · '+hours+' 小时 · '+count+' 次有效请求 · 计算费 $'+net.toFixed(2)+' · 每千次 $'+(net*1000/count).toFixed(3):''
 return <section><div className="bar9"><select value={i} aria-label="算力卡" onChange={e=>set(+e.target.value)}>{cards.map(([k,v,p],j)=><option key={k} value={j}>{k} · {v} GB · ${p.toFixed(2)}/卡时</option>)}</select><input type="number" placeholder="整机租用小时" value={hours} onChange={e=>h(e.target.value)}/><input type="number" placeholder="符合要求的请求数" value={count} onChange={e=>n(e.target.value)}/></div>
 <p>{text||'请填实际小时数和有效请求数。'}</p><button className="btn" disabled={!ok} onClick={()=>onResult(text)}>将试算记入底稿</button></section>
}
export function Practice({at,save,keep}){
 const [label,q,p1,p2,fields,sources]=briefs[at],key='vcsdn9:practice:'+at
 const [d,set]=S(()=>{try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}),[msg,note]=S('')
 const update=(k,v)=>{const x={...d,[k]:v};set(x);try{localStorage.setItem(key,JSON.stringify(x));note('底稿已保存到本机')}catch{note('本机保存失败，请导出底稿。')}}
 const missed=fields.filter((s,i)=>!d[i]?.trim()),md=['# '+label+' · 评审底稿',q,...fields.map((s,i)=>'## '+s+'\n'+(d[i]||'待补充')),d.calc||'','## 对照来源',...sources.map(([t,url])=>'- ['+t+']('+url+')'),'课程 '+at].join('\n\n')
 return <section className="field10 sheet10"><h2>{q}</h2><p>{p1}</p><p>{p2}</p>
 {at==='hw.32'&&<Adc/>}{at==='mlsys.34'&&<Rates onResult={v=>update('calc',v)}/>}
 <div className="bar9">{sources.map(([t,url])=><a key={url} target="_blank" rel="noreferrer" href={url}>{t} ↗</a>)}</div>
 <details><summary>可选 · 在本机编辑{label}底稿</summary>{d.calc&&<p>{d.calc}</p>}
 <div className="form10">{fields.map((s,i)=><label key={s}>{s}<textarea value={d[i]||''} onChange={e=>update(i,e.target.value)}/></label>)}</div>
 <p aria-live="polite">{missed.length?'待补 '+missed.length+' 项，下一处是「'+missed[0]+'」。':'字段已填齐，证据仍需人工核实。'} {msg}</p>
 <div className="bar9"><button className="btn main" disabled={!d.calc&&missed.length===fields.length} onClick={()=>save(label+'.md',md)}>下载底稿</button><button className="btn" disabled={!d.calc&&missed.length===fields.length} onClick={()=>keep(md,label).then(()=>note('已存入本机知识库'),()=>note('保存失败，请下载。'))}>存入私人知识库</button></div>
 </details></section>
}