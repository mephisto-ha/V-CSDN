"""Optional, read-only HTML export of the public review materials. Run after ops/pages.mjs."""
from collections import defaultdict
from pathlib import Path
from html import escape
from urllib.parse import quote
import hashlib
import json
import re

root = Path(__file__).resolve().parents[1]
site = root / "dist-pages"
out = site / "review"
base = "https://mephisto-ha.github.io/V-CSDN/"
repo = "https://github.com/mephisto-ha/V-CSDN"
nodes = json.loads((site/"ai/network.json").read_bytes())["nodes"]
items = json.loads((site/"ai/index.json").read_bytes())["items"]
lookup = {k:i for i in items for k in i["at"]}
tracks = defaultdict(list)
for n in nodes:
    assert n["at"] in lookup and re.fullmatch(r"[\w.-]+", n["at"])
    tracks[n["tid"]].append(n)
out.mkdir(exist_ok=True)
css = """body{margin:0 auto 54px;padding:0 5%;max-width:1040px;color:#20252c;background:#fff;font:16px/1.75 system-ui,'Microsoft YaHei',sans-serif;overflow-wrap:anywhere}
header,footer{font-size:14px;padding:16px 0;border-bottom:1px solid #e0e4e8}footer{margin-top:2em;border-top:1px solid #ddd;border-bottom:0}
header b{color:#c43720}header a,footer a{margin-left:16px}a{color:#1155a0;text-decoration:none}a:hover{text-decoration:underline}
h1{font-size:clamp(24px,4vw,32px);line-height:1.35;margin:30px 0 12px}h2{font-size:21px;margin:28px 0 12px;padding-bottom:6px;border-bottom:1px solid #e3e7ed}
small,.muted{font-size:14px;color:#576674}pre{font:14px/1.72 Consolas,'Microsoft YaHei',monospace;white-space:pre-wrap;overflow-wrap:anywhere;tab-size:2;border-left:3px solid #c2d2e4;background:#f6f8fb;padding:12px 18px}pre.text{font:inherit}
ul,ol{padding-left:1.3em}li{margin:6px 0}ul.grid{list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:2px 22px;padding:0}ul.grid li{border-bottom:1px solid #eee;padding:4px 0}
nav{margin:1em 0;line-height:2.2}nav a{margin-right:20px}blockquote{margin:12px 0;border-left:3px solid #cf442d;padding:8px 16px;background:#fff7f4}"""
def link(href, label):
    return '<a href="'+escape(href,quote=True)+'">'+escape(str(label))+'</a>'
def h(s):
    return '<h2>'+escape(s)+'</h2>'
def para(s):
    return '<p>'+s+'</p>'
def pre(s, kind=""):
    return '<pre class="'+kind+'">'+escape(s, quote=False)+'</pre>'
def ul(rows,grid=False):
    return '<ul'+(' class="grid"' if grid else '')+'>'+''.join('<li>'+r+'</li>' for r in rows)+'</ul>'
def nav(rows):
    return '<nav>'+''.join(rows)+'</nav>'
def save(name,title,body):
    assert re.fullmatch(r"[\w.-]+\.html",name)
    header='<header><b>V-CSDN</b>'+link('index.html','审阅首页')+link('courses.html','课程目录')+link('source.html','源码目录')+link(repo,'GitHub')+'</header>'
    foot='<footer>V-CSDN 9.4'+link('../','打开网站')+link('../SOURCES.md','项目来源')+link('../LICENSES.txt','第三方许可')+link(repo+'/blob/main/docs/credits.md','课程署名')+'</footer>'
    page='<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,follow"><title>'+escape(title)+' · V-CSDN</title><style>'+css+'</style></head><body>'+header+'<main><h1>'+escape(title)+'</h1>'+body+'</main>'+foot+'</body></html>'
    (out/name).write_bytes(page.encode())
def parts(s,limit=11500):
    """Preserve line boundaries wherever possible. Joined text equals the input."""
    result=[]
    while len(s)>limit:
        n=s.rfind('\n',0,limit)+1
        if n<limit//3:n=limit
        result.append(s[:n])
        s=s[n:]
    result.append(s)
    return result
def filename(stem,num):
    return stem+('' if num==0 else '-p'+str(num+1))+'.html'
def render(stem, title, text, intro, kind=""):
    chunks=parts(text)
    assert ''.join(chunks)==text
    lineno=1
    for pos,chunk in enumerate(chunks):
        buttons=[]
        if pos:buttons.append(link(filename(stem,pos-1),'上一段'))
        if pos+1<len(chunks):buttons.append(link(filename(stem,pos+1),'下一段'))
        if len(chunks)>2:buttons.append(link(filename(stem,0),'回到开头'))
        count=f'第 {pos+1} / {len(chunks)} 段'
        if kind!='text':count+=f'　起始行 L{lineno}'
        save(filename(stem,pos),title,intro+'<small>'+count+'</small>'+nav(buttons)+pre(chunk,kind)+nav(buttons))
        lineno+=chunk.count('\n')
    return len(chunks)

sections = {
    "页面与课程": "main.jsx layout.jsx program.cjs program.jsx pathways.json outcomes.json workflows92.json hub93.jsx labs94.css relations94.txt study.jsx lib.jsx md.jsx",
    "知识库与图谱": "knowledge.jsx library93.cjs reading93.cjs reading93.json examples93.json network94.jsx force94.jsx concepts94.cjs network94.css doclinks93.jsx",
    "设计研究与工程": "visual-research.jsx design-research.json modern.jsx inside8.jsx project-index.cjs originals7.jsx refund.jsx trace.jsx estimate.jsx evidence.jsx",
    "仿真与硬件": "bench.jsx hardware.jsx schematic8.jsx board.js avr.js cc-front.js cc.js",
    "构建、索引与样式": "build.cjs ai.cjs repair.cjs editorial.cjs boot.js base.js base.css site.css site2.css site9.css hub93.css inside8.css",
}
source_index=''
def show_file(relpath,key):
    f=root/relpath
    data=f.read_bytes()
    digest=hashlib.sha256(data).hexdigest()
    intro=para(link(repo+'/blob/main/'+quote(relpath),'在 GitHub 查看')+'　'+link('https://raw.githubusercontent.com/mephisto-ha/V-CSDN/main/'+quote(relpath),'原始文件'))+'<small>SHA-256　'+digest+'</small>'
    count=render(key,relpath,data.decode('utf-8'),intro)
    return link(key+'.html',relpath)+'　<small>'+str(count)+' 段</small>'
for category,names in sections.items():
    source_index+=h(category)+ul([show_file('source/'+f,'s-'+f) for f in names.split()],True)
other=['ops/pages.mjs','cli/vcsdn.mjs','cloud/src/relations.mjs','cloud/src/mcp.js','tests/pages.cjs','tests/labs94.test.mjs','tests/network94.test.mjs','tests/program.test.mjs','tests/knowledge.test.mjs']
source_index+=h('构建、CLI 与测试')+ul([show_file(f,'s-'+Path(f).name) for f in other],True)
# For project lessons keep the embedded source, attribution and license together.
db=json.loads((root/'source/inside8.json').read_bytes())
mall=db['meta']['mall']
target=next(v for v in db['pages'].values() if v['f'].endswith('/AdminOrderService.java'))
assert 'wxPayService.refund' in target['data'].splitlines()[127]
intro=para(link(mall['url'].replace('/tree/','/blob/')+'/'+target['f'],'上游固定版本')+'　'+link('c-eng.18.html','课程 eng.18'))+para(escape(mall['repo']+' @ '+mall['commit']))+pre(mall['copy'])
render('refund-code','AdminOrderService.java',target['data'],intro)
samples=root/'assets/samples/shadcn'
dashboard=next(samples.glob('*examples--dashboard--page.tsx'))
source_index+=h('课程引用的工程原件')+ul([link('refund-code.html','litemall · AdminOrderService.java'),link('dashboard.html','shadcn/ui · dashboard/page.tsx')])
render('dashboard','shadcn/ui · dashboard/page.tsx',dashboard.read_text('utf-8'),para(link('c-art.9.html','课程 art.9')+'　'+link('../assets/samples/shadcn/SOURCES.md','原始资料'))+pre((samples/'LICENSE.md').read_text('utf-8')))
save('source.html','关键源码目录',para('这里展示当前版本选取的文本文件。每个文件按原行序分段，保留文件路径和原文件摘要。复制时只取正文。完整项目、二进制资源和依赖请从 '+link(repo,'源码仓库')+' 获取。')+source_index)

def courselink(key,label=None):
    row=lookup[key]
    return link('c-'+row['at'][0]+'.html',label or key+'　'+row['t'])
labdata = json.loads((root/'source/labs94.json').read_bytes())
labs = labdata['labs']
assert set(labs).issubset(lookup)
for i in items:
    first=i['at'][0]
    p=(site/i['p']).resolve()
    assert p.is_relative_to((site/'ai').resolve()) and p.suffix=='.md'
    intro=para('课号　'+escape(' · '.join(i['at']))+'　'+link('../'+i['p'],'原始 Markdown')+'　'+link('../#l-'+first,'交互版课程'))+para('来源与许可　'+escape(i.get('l') or '见原始资料'))
    if first=='eng.18':intro+=para(link('refund-code.html','查看退款处理文件 AdminOrderService.java'))
    if first=='art.9':intro+=para(link('dashboard.html','查看经营看板入口源码'))
    for at in i['at']:
        if at not in labs:continue
        lab = labs[at]
        title = at+' · '+lab['title']
        intro+=para(link('lab-'+at+'.html','核对实验 · '+title))
        meta=nav([courselink(at),link(repo+'/blob/main/labs/'+lab['file'],'源文件')])
        meta+=para(escape(lab['q']))+pre(lab['code'])
        meta+=h('运行记录')+para(escape(lab['engine']+' · '+labdata['ranAt']+' · 退出码 '+str(lab['exit'])))
        meta+=pre(lab['out'] or '（没有输出）')+para(escape(lab['why']))
        if lab['lang']=='mysql':meta+=para('仅限隔离的 MySQL 测试实例。复跑使用 python labs/run.py db --check --mysql 。')
        else:meta+=pre(lab['cmd'])
        save('lab-'+at+'.html',title,meta)
    render('c-'+first,i['t'],p.read_text('utf-8'),intro,'text')
dirs=[]
for tid,group in tracks.items():
    name=group[0]['track']
    arr=''
    for stage in dict.fromkeys(n['stage'] for n in group):
        arr+=h(stage)+ul([courselink(n['at'],n['at']+'　'+n['title'])+'<br><small>'+escape(n['question'] or n['origin'])+'</small>' for n in group if n['stage']==stage])
    save('t-'+tid+'.html',name,arr)
    dirs.append(link('t-'+tid+'.html',name)+'　<small>'+str(len(group))+' 个课位</small>')
save('courses.html','课程目录',para(f'{len(tracks)} 个方向，{len(nodes)} 个课位，共用 {len(items)} 份资料。相同材料合并显示，保留对应的全部课号。')+ul(dirs,True)+nav([link('../ai/inspection.csv','逐课表'),link('../ai/network.json','课程关系'),link('../llms.txt','Markdown 目录')]))

head=para('公开课程与前端源码的静态阅读版。无需登录、下载压缩包或运行 JavaScript。')+nav([link('courses.html','课程目录'),link('source.html','源码目录'),link('criteria.html','课程与产品审阅标准'),link(repo+'/archive/refs/heads/main.zip','源码 ZIP')])
samples=[
    ('订单退款', 'eng.18','refund-code.html','AdminOrderService.java','核对第 128 行发起退款、第 151 行更新订单与第 160 行恢复库存的执行顺序。逐一判断这些调用能证明什么。'),
    ('经营看板','art.9','dashboard.html','dashboard/page.tsx','对照设计研究、指标卡和表格的输入，核实哪一个组件接收订单明细。'),
    ('同源课程','sec.44','s-library93.cjs.html','library93.cjs','sec.44、aiapp.12、biz.6、llm.36 引用同一份资料。不同入口应该解决什么问题？'),
    ('硬件交底','hw.33','s-hardware.jsx.html','hardware.jsx','区分已有的设计资料、测量记录和等待验证的假设。'),
    ('模型实现','llm.37','s-inside8.jsx.html','inside8.jsx','比较模型结构、注意力的代码及课内文件定位。')]
start=head+para(f'{len(labs)} 个课位附带实验记录。'+link('lab-c.14.html','示例 · C 指针运算'))+h('从原件核对课程')
for label,key,file,name,desc in samples:
    start+=para('<b>'+escape(label)+'</b>　'+courselink(key)+'　'+link(file,name)+'<br>'+escape(desc))
start+=h('沿着源码查一次跳转')+para('从 '+link('s-main.jsx.html','main.jsx')+' 核对课号路由，查看 '+link('s-knowledge.jsx.html','knowledge.jsx')+' 如何读取资料，再对照 '+link('s-network94.jsx.html','network94.jsx')+'、'+link('s-force94.jsx.html','force94.jsx')+' 与 '+link('s-concepts94.cjs.html','concepts94.cjs')+'。判断课表相邻、共用术语与概念依赖如何区分。')+h('课程方向')+ul(dirs,True)
start+=h('完整性与复现')+para('静态阅读页适合按文件审校和准备补丁。完整构建需要源码仓库中的 source、assets、ops 等目录。源码、试用网页和可读文本分开提供。')+nav([link('../ai/inspection.csv','逐课表'),link('../ai/index.json','资料索引'),link('../ai/network.json','课位关系'),link(repo+'/blob/main/README.md','构建方式'),link('s-pages.cjs.html','站点测试')])
save('index.html','V-CSDN 9.4 工程与课程审阅',start)
criteria=(root/'docs/review-criteria.md').read_text('utf-8')
save('criteria.html','课程与产品审阅标准',nav([link('courses.html','课程正文'),link('source.html','工程文件'),link('c-eng.18.html','退款案例'),link('c-art.9.html','设计案例')])+''.join(h(p[3:]) if p.startswith('## ') else para(escape(p)) for p in criteria.strip().split('\n\n') if not p.startswith('# ')))
print(f'{len(nodes)} course slots, {len(items)} materials, {len(list(out.glob("*.html")))} HTML files')
