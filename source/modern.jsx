import {saveFile} from './store.js'
const React=window.React
const items=[['camera','影像工具','取景器和镜头谁先被看见？缩小到 24 px 后再比较镜头内的层次。'],['headphone','音频服务','检查耳罩与头梁之间的负形。在深色播放器里，耳罩与底色是否仍能区分？'],['video_game','游戏发行','手柄的按键颜色在小尺寸下是否仍能辨认？按钮旁需要保留文字标签。'],['package','物流履约','箱体上沿和胶带能否区分？比较发货列表与空状态页的尺寸。'],['shopping_bags','电商活动','购物袋相互叠压后，哪个轮廓在窄屏中还完整？'],['artist_palette','创作工具','对比颜色数量和笔刷轮廓。将工具入口缩小后还能看出调色板吗？'],['laptop','企业软件','屏幕与机身需要多大明度差？把素材放进暗色导航后检查四周。'],['rocket','新功能发布','观察喷焰与主体的方向，标题放在哪一侧更容易保持完整轮廓？']]
const styles=[['3d.png','3D'],['color.svg','彩色矢量'],['flat.svg','平面'],['high_contrast.svg','高对比']]
const img=(k,f)=>window.__MODERN?.[k+'_'+f]||'assets/modern/'+k+'_'+f
export function Modern({D,initial=0}){
 const [item,pick]=React.useState(initial),[index,choose]=React.useState(0),[sz,resize]=React.useState(128),[dark,mode]=React.useState(false),[note,set]=React.useState(''),[name,rename]=React.useState('')
 const [k,label,desc]=items[item], [f,style]=styles[index]
 const src=img(k,f)
 const draft=['# '+name,'使用位置　'+label,'交付尺寸　'+sz+' px · '+(dark?'深色':'浅色')+'背景','采用版本　'+style,'判断依据　'+note,'源文件　'+k+'_'+f,'Microsoft Fluent Emoji · MIT · https://github.com/microsoft/fluentui-emoji','交付前核对原文件和授权。素材包的 LICENSE.txt 在 assets/modern 中。'].join('\n\n')
 return <section className="ed-box prodesign field10">
 <div className="bizhead"><h2>同一套产品插画如何适配不同页面</h2><a href="https://github.com/microsoft/fluentui-emoji" target="_blank" rel="noreferrer">Microsoft Fluent Emoji · MIT ↗</a></div>
 <div className="prolist">{items.map(([key,t],i)=><button key={key} aria-pressed={item===i} onClick={()=>pick(i)}><img src={img(key,'3d.png')} alt=""/>{t}</button>)}</div>
 <div className={'progrid'+(dark?' dim':'')}>{styles.map(([suffix,t],i)=><button key={suffix} aria-pressed={index===i} onClick={()=>choose(i)}><span><img alt={label+' · '+t} style={{width:sz}} src={img(k,suffix)}/></span><b>{t}</b></button>)}</div>
 <div className="bar9"><label>显示宽度　<input type="range" min="16" max="144" step="8" value={sz} onChange={e=>resize(+e.target.value)}/> {sz} px</label><button className="btn" onClick={()=>mode(!dark)}>切换到{dark?'浅色':'深色'}背景</button><a download={k+'_'+f} href={src}>下载所选原件</a></div>
 <p>{desc}</p>
 <p>这里使用同一作者团队发布的四个原文件。交付给开发时，逐一指定用途、像素尺寸、背景与格式。在 Figma 中按用途建立组件变体，把开发侧资源键写入交付说明。网页端在实际布局宽度下复核，避免把营销页的大图直接缩进操作栏。</p>
 <details><summary>交付给产品与前端</summary><p>IBM Carbon 将说明性图形与操作图标分开，并对表现型插图的使用场景作了区分。这里把它作为评审参考，微软素材按原许可使用。<a href="https://carbondesignsystem.com/elements/pictograms/usage/">查看规范</a></p><input placeholder="产品与页面名称" value={name} onChange={e=>rename(e.target.value)}/><textarea placeholder="写下选用理由、实际测试尺寸和不适用的场景" value={note} onChange={e=>set(e.target.value)}/><button disabled={!note.trim()||!name.trim()} className="btn main" onClick={()=>saveFile('视觉交付.md',draft,'text/markdown')}>下载交付说明</button></details>
 <div className="bizhead"><D to="/design">31 个设计委托与品牌系统 ›</D><D to="/l/art.10">产品外壳与参数建模 ›</D><D to="/l/art.11">视觉资产评审依据 ›</D></div></section>
}
import dashboard from '../assets/samples/shadcn/apps--v4--app--(app)--examples--dashboard--page.tsx'
import tasks from '../assets/samples/shadcn/apps--v4--app--(app)--examples--tasks--page.tsx'
export function Interfaces({D,initial=0}){
 const [ix,choose]=React.useState(initial),[dark,toggle]=React.useState(false),[zoom,focus]=React.useState(false)
 const [id,title,check,code,explain]=[
 ['dashboard','经营看板','客户下钻某天的订单时，图表和明细表要采用同一时区和退款口径。先检查筛选范围影响了哪些汇总，再用明细合计验证。',dashboard,'入口把导航、摘要、趋势图和明细拆成组件。DataTable 接收 data，不能据此推断图表也用了同一份数据。对接真实服务时要复核两处查询条件。'],
 ['tasks','任务管理','把审核人视角换成执行人视角。筛选后哪些批量操作仍有效？需求要明确跨页选择、重复提交和无权限时的反馈。',tasks,'getTasks 读取本地文件并通过 schema 校验数组。交付时把样例数据替换成按权限过滤的接口，保留边界校验。'],
 ['cards','组件系统','组件并排时检查标题基线、单位、辅助信息和主要操作。把中文名称换成长文本，确认数字与主要操作没有被挤掉。',null,'为金额、时间、状态和空数据各写一条显示规则。与开发约定最小可用宽度、加载状态和暗色背景，再把规范带到业务页面。']
 ][ix]
 const file='ui-'+id+'-'+(dark?'dark':'light')+'.png'
 return <section className="ed-box prodesign field10">
 <div className="bizhead"><div className="ed-tabs">{['经营看板','任务管理','组件系统'].map((x,n)=><button key={n} aria-pressed={ix===n} onClick={()=>choose(n)}>{x}</button>)}</div><div className="bar9"><button className="btn" onClick={()=>toggle(!dark)}>{dark?'查看浅色':'查看深色'}</button><button className="btn" onClick={()=>focus(!zoom)}>{zoom?'适应宽度':'放大查看'}</button></div></div>
 <div className="product10"><div className="shot10" tabIndex="0"><img className={zoom?'zoom10':''} alt={title+' · shadcn/ui 官方示例'} src={window.__MODERN?.[file]||'assets/modern/'+file}/></div>
 <div><small>shadcn/ui  ·  MIT</small><h2>{title}的交付边界</h2><p>{check}</p><p>{explain}</p><p>图像为官方预览，画面中的数据仅供展示。源码和预览可能来自不同修订。</p>
 <a target="_blank" rel="noreferrer" href={'https://github.com/shadcn-ui/ui/tree/main/apps/v4/public/examples'}>原始图版 ↗</a>　<D to="/l/eng.19">检查部署链路 ›</D></div></div>
 {code&&<details><summary>对照页面入口 · {id}/page.tsx</summary><pre className="src10">{code.split('\n').map((s,i)=><span key={i} className={/DataTable |SectionCards |ChartAreaInteractive |getTasks|taskSchema\)/.test(s)?'focus10':''}>{i+1}　{s+'\n'}</span>)}</pre><a href={'https://github.com/shadcn-ui/ui/blob/main/apps/v4/app/(app)/examples/'+id+'/page.tsx'}>查看上游文件 ↗</a></details>}
 </section>
}
export function Commercial({D}){return <><Interfaces D={D}/><Modern D={D}/></>}
