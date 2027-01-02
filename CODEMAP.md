# V-CSDN 9.4 源码阅读顺序

| 位置 | 入口与用途 |
|---|---|
| 构建 | [构建程序](source/build.cjs)组装课程、网页和离线文件。修改源文件后运行 node source/build.cjs。 |
| 课内编排 | [课序](source/program.cjs) · [方向](source/pathways.json) · [阶段](source/outcomes.json) · [工作流](source/workflows92.json) |
| 课程与资料 | [统一索引](source/library93.cjs) · [阅读问题](source/reading93.json) · [段落选取](source/reading93.cjs) · [源码与技术对照](source/examples93.json) · [业务和研究资料](source/practice93.json) |
| 阅读界面 | [入口与路由](source/main.jsx) · [课程页](source/base.js) · [资料与工作流](source/hub93.jsx) · [知识库](source/knowledge.jsx) · [文档关系](source/doclinks93.jsx) |
| 概念网络 | [原版画布](source/force94.jsx) · [查找与邻域](source/network94.jsx) · [概念及教程对应](source/concepts94.cjs) · [图谱测试](tests/network94.test.mjs) |
| 设计研究 | [论文和研究方法](source/design-research.json) · [课内比较](source/visual-research.jsx) · [商业原件](source/modern.jsx) |
| 开发接口 | [Agent 目录](source/ai.cjs) · [CLI](cli/vcsdn.mjs) · [示例笔记](examples/vault/) · [关联规则](cloud/src/relations.mjs) · [MCP](cloud/src/mcp.js) |
| 本机服务 | [启动程序](local/server.mjs) · [数据库](cloud/migrations/) · [路由](cloud/src/worker.js) · [运营后台](source/business.jsx) · [业务接口](cloud/src/business.js) |
| 课内实验 | [实验文件](labs/) · [执行记录](source/labs94.json) · [运行测试](tests/labs94.test.mjs) · [概念关联类型](source/relations94.txt) |
| 验收 | [需求核对](docs/acceptance93.md) · [检查说明](docs/verification.md) · [回归测试](tests/) · [发布说明](README.md) |

生成的课程索引见 [ai/network.json](https://mephisto-ha.github.io/V-CSDN/ai/network.json)。检索正文独立装载，见 web/data/passages.json。不要直接修改生成文件。预览旧网址 #plan、#flow、#desk 和 #studio 时会显示当前的工作流。旧版服务端的历史资料接口保留，网页不要求使用。

