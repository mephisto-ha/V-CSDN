# 如何拿到可修改的完整工程

源码在 [main](https://github.com/mephisto-ha/V-CSDN/tree/main)，[下载源码 ZIP](https://github.com/mephisto-ha/V-CSDN/archive/refs/heads/main.zip)。[gh-pages](https://github.com/mephisto-ha/V-CSDN/tree/gh-pages) 仅含构建结果。安装和运行见 [README](README.md)。

## 无附件阅读

[审阅入口](https://mephisto-ha.github.io/V-CSDN/review/) · [课程与产品标准](https://mephisto-ha.github.io/V-CSDN/review/criteria.html) · [正文目录](https://mephisto-ha.github.io/V-CSDN/review/courses.html) · [源码分段阅读](https://mephisto-ha.github.io/V-CSDN/review/source.html)

这些静态 HTML 页面无需登录或执行 JavaScript。可直接核对[退款课正文](https://mephisto-ha.github.io/V-CSDN/review/c-eng.18.html)、[上游 Java 文件](https://mephisto-ha.github.io/V-CSDN/review/refund-code.html)、[经营看板课](https://mephisto-ha.github.io/V-CSDN/review/c-art.9.html)与[看板组件](https://mephisto-ha.github.io/V-CSDN/review/dashboard.html)。若只能访问 GitHub，可读 [审阅标准原文](docs/review-criteria.md)。

维护时在完成 node ops/pages.mjs 构建后运行 python ops/readable.py（Python 3.10 或更新版本）。该可选步骤在 dist-pages/review 下生成分段文本及目录，仅供浏览。生成器只使用项目的公开课程和选定源码。新版本更改文件名或工程原件后先更新白名单并检查链接。

## 核对输入

读 [构建脚本](source/build.cjs)、[课序](source/program.cjs)、[资料检索](source/library93.cjs)、[图谱](source/network94.jsx) 和 [课内原件](source/inside8.json)。[教材](source/courses.json) 超过 20 MB，网页可能截断。需要批量处理时请解压源码后在本机用 JSON 解析器读取。

- [文件导读](CODEMAP.md)与[验收边界](docs/acceptance93.md)说明实现位置和仍需人工核验的内容。
- [资料入口](https://mephisto-ha.github.io/V-CSDN/llms.txt)、[目录](https://mephisto-ha.github.io/V-CSDN/ai/index.json)、[逐课表](https://mephisto-ha.github.io/V-CSDN/ai/inspection.csv)均可直接读取。
- [课位间的关系](https://mephisto-ha.github.io/V-CSDN/ai/network.json)与[概念关联](source/concepts94.cjs)依据不同。课表顺序及术语命中不能直接证明先修关系。
- [退款课程的 Markdown](https://mephisto-ha.github.io/V-CSDN/ai/projects/eng.18.md)与[网页](https://mephisto-ha.github.io/V-CSDN/#l-eng.18)可用于对照。网页支持逐行定位。静态 Markdown 保留查阅顺序和来源。
- [设计研究原始索引](source/design-research.json)和[商业案例记录](docs/brand-pages.json)需要对照原作者页面核实，不要将编辑推断归给原作者。

只能访问网页时，可先审校内容。未读到工程源文件、未构建或未执行浏览器测试时，请分别标明。旧版的覆盖表不代表当前版本。
