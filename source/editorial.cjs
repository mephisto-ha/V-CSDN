// The questions below are editorial cross-references. Do not assign third-party authorship to old notes.
const rows=`
prompt|aiapp.15|生成的变更如何通过已有验收用例
context|aiapp.16|检索结果缺少关键段落时还需要补什么
agent|sec.45|工具调用前由谁确认写入权限
eval|research.9|调过参数的样本还能否参与最终评分
rag|aiapp.16|一条答案能否回到原始段落
request|eng.19|反向代理把请求交给了哪个服务
htmlcss|art|同一套界面如何在窄屏保留操作
js|eng.17|组件改名后哪些调用会先报错
react|art|页面数据如何传给表格组件
nextjs|art|服务端读取的数据在哪里校验
threejs|sim|板卡视图和固件执行如何保持同步
api|eng.18|重复退款请求由哪一层处理
fastapi|x|从商店范例追踪路由与数据模型
db|eng.18|订单状态和库存分别在什么时候写入
auth|login|登录状态和访问令牌有何区别
cache|eng.19|更新发布后旧资源为什么仍会被使用
scope|biz.8|一笔订单究竟包含哪些交付项
git|eng.17|如何让一次提交可以独立复查
test|eng.18|现有测试有没有验证库存变化
deploy|eng.19|前端部署路径与网关配置如何匹配
arch|eng.19|一条请求依赖哪些服务
observe|eng.19|错误发生在网关还是下游服务
threat|sec.47|服务清单遗漏了哪些数据边界
websec|sec.45|谁可以批准写入操作
secrets|kb-ai|怎样给助手分配只读权限
access|aiapp.16|知识库权限是否覆盖原文引用
incident|sec.48|整改和复测需要保存什么记录
circuit|hw.28|怎样从引脚追到原理图
mcu|hw.29|旋钮读数如何触发固件事件
pcb|hw.30|换接口需要重做哪些生产文件
sensor|hw.32|同一读数在两块板上怎样换算
mech|art.10|孔位和板框的尺寸如何联动
reliab|hw.32|哪些条件必须在真板上复核
mobile|learn-app|移动版本上线前要保留哪些验证记录
game|game.21|角色移动与碰撞由哪些节点处理
data|research.8|退货行如何影响销售额汇总
hierarchy|art|经营看板的首屏如何安排信息
type|design|长标题怎样改变品牌版式
motion|game.21|移动速度和碰撞反馈如何配合
a11y|art|高对比资源如何保留辨识度
structure|art.8|叙述顺序怎样影响读者判断
sentence|art.8|一段对话怎样改变叙述节奏
story|art.8|人物之间如何分配信息
explain|research.10|软件说明书怎样交给同行复核
revise|design|改稿如何保留甲方要求的识别特征
form|art.10|模型轮廓如何对应结构尺寸
value|art|暗色主题里哪个层级会消失
color|art|同一图形换配色后是否仍然清晰
compose|design|视觉重心和主要文字如何协调
taste|art|如何评审不同场景的设计交付物
script|learn-anim|脚本如何拆成可独立修改的镜头
shot|learn-anim|镜头之间如何保持空间连续
animate|learn-anim|时间分配如何改变动作观感
pipeline|game.22|资源、节点和脚本的修改由谁负责
edit|game.23|背景声和反馈音如何分组
question|research.10|工具解决的是哪个可验证的问题
lit|research.7|引用怎样回到作者和页码
design|research.9|如何划分调参与验证用的数据
stats|research.9|样本选择会怎样影响估计结果
repro|research.10|公开版本如何让审稿人复现结论
`.trim().split('\n')
module.exports=function apply(D){
 const missing=new Set(require('./missing91.json'))
 let removed=0
 for(const x of [...Object.values(D.lessons),...Object.values(D.articles)]){
  if(x.html)x.html=x.html.replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g,(m,url,label)=>{
   if(!missing.has(url.split('#')[0]))return m
   removed++
   return label+'（原站返回 404）'
  })
 }
 console.log('下线返回 404 的外链',removed,'处')
 const guide=require('./guide.json')
 const routes=require('./route8.js').routes
 const current={structure:'art.1',sentence:'art.2',story:'art.3',htmlcss:'art.9',react:'art.9',nextjs:'art.9',hierarchy:'art.9',a11y:'art.11',value:'art.11',color:'art.11',taste:'art.11'}
 const other={
  sim:['开发板接线、编辑器和运行状态','改变一项输入后，分别观察板卡和串口记录。把可视化反馈和真实器件的测量结果分开记录。'],
  x:['FastAPI 商城项目','沿目录找到路由、请求参数和持久化定义。记录一个字段在各层的名称与默认值。'],
  login:['账号和访问凭据','登录会话用于网页操作。给工具创建单独的访问令牌，按资料库选择权限。撤销后复核该工具能否继续读取。'],
  'kb-ai':['访问令牌与文档授权','在令牌页选择允许读取的资料库。仅在需要投稿时开放草稿权限，审批仍由成员在网页操作。'],
  'learn-app':['Flutter 与应用分发','选择一种目标设备，逐项标明构建环境、实测结果、隐私说明和商店审核要求。'],
  'learn-anim':['Godot 动画工程','打开关键帧与轨道课程，记录一个镜头的时间范围、角色动作、相机和声音分别由哪些轨道控制。'],
  design:['商业设计委托','在品牌案例里选择一种媒介，比较标题长度、主图裁切与标志位置，保留缩放后的可读性证据。']
 }
 for(const row of rows){
  const [id,link,focus]=row.split('|'),key='k-'+id,item=D.content.articles.find(a=>a.id===key)
  const b=D.articles[key],k=current[id]||link,g=guide[k],name=item.title
  const dest=k.includes('.')?'l-'+k:k
  const paper=require('./design-research.json')[k]
  const [heading,why]=paper?[paper.title,paper.job]:g?[g[0]+' · '+g[1],g[4]]:other[k]
  const tabs=paper?[paper.by,paper.loc]:g?routes[k].slice(1).map(([label,n,loc])=>label+(typeof loc==='number'?' L'+loc:'')):[]
  const lead=paper?'<p class="guide10">以下为原有编辑笔记。可对照 <a href="'+paper.url+'">'+paper.name+'</a>　'+paper.loc+'</p><p><a href="#'+dest+'">'+heading+' ›</a></p><p>'+why+'</p>':'<p class="guide10">编辑笔记 · 原稿未附一手出处。以下案例用于对照。</p><p><a href="#'+dest+'">'+heading+' ›</a></p><p>'+why+'</p>'
  const main=b.html.slice(b.html.indexOf('<h2 id="s1"'),b.html.indexOf('<h2 id="s4"')).replace(/<blockquote>[\s\S]*?<\/blockquote>/g,'')
  if(!main||!main.includes('id="s3"'))throw Error(key)
  const body=main.split(/<h2[^>]*>.*?<\/h2>/).slice(1)
  const related=[...b.html.slice(b.html.indexOf('<h2 id="s5"')).matchAll(/<a href="(\/a\/[^"]+)"[^>]*>[\s\S]*?<\/a>/g)].map(x=>D.content.articles.find(y=>y.id===x[1].slice(3))).filter(Boolean)
  const cite=related.map(a=>'<li><a href="/a/'+a.id+'">'+a.title.split(' · ')[0]+'</a></li>').join('')
  b.toc=b.toc.slice(0,5);const heads=[name+'的使用场景','方案选择','常见问题',heading,'相关资料']
  const blocks=[...body,'<p><a href="#'+dest+'">'+focus+'？</a></p>'+(tabs.length?'<p>'+tabs.join('　·　')+'</p>':''),'<ul>'+(g?'<li><a href="#l-'+g[2]+'">相关原理 · '+g[1]+'</a></li>':'')+cite+'</ul>']
  b.html=lead+b.toc.map((h,i)=>{h.text=heads[i];return '<h2 id="'+h.id+'">'+h.text+'</h2>'+blocks[i]}).join('\n')
  item.title=name+' · '+focus
  item.heads=heads
  item.summary=focus+'？'
 }

 for(const k of ['case-method','case-effects','prompt-recipes']){
  const b=D.articles[k];if(!b.sources?.length)b.html='<p class="guide10">本站编辑笔记 · 原稿没有列出一手出处</p>'+b.html
 }
}