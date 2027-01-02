# 本机业务版验收记录

[47 项检查明细](test-results.txt)。Windows x64，Node.js 24.21.0，SQLite，Playwright Chromium。使用独立测试目录和临时账号。测试过程中没有连接生产服务、支付渠道或实际商户。未执行远端数据库迁移。

| 测试 | 覆盖 |
|---|---|
| tests/site.test.cjs，16 项 | 顶栏顺序、首页粒子与视频、旧进度迁移、仿真工程、窄屏布局、报价导出、离线与断网恢复等 |
| tests/local-ui.test.mjs，1 条浏览器长流程 | 创建管理员、发码、兑换、知识关联、任务管理深色原图与源码、采样代码、算力试算、资料下载和离线图片 |
| tests/business.test.mjs，5 项 | 订单身份与唯一流水、企业和个人额度、并发兑换、CLI 草稿审核与隔离、重启和快照恢复、发布模式代理头及会话检查 |
| tests/program.test.mjs，1 条浏览器长流程 | 检查 30 个方向、153 个阶段、11 篇研究的课程引用、窄屏、颜色测量、八条工作流、导出和课内跳转。未发请求验证每个外站。 |
| tests/knowledge.test.mjs，1 条浏览器长流程 | 38 个案例索引，按文件与问题查找，原件定位，本机收藏、图谱去重与 Obsidian 文件夹预览，移动端商业设计 |
| tests/network94.test.mjs，2 项 | 验证 221 个概念连通、665 个课位可达，浏览器点击实际节点、拖动、缩放、筛选、搜索、调整距离、切换思维导图和选型图、检查手机布局 |
| tests/links93.test.mjs，2 项 | 302 篇有效文档跨页查询、已删除和未审核资料隔离、标签分组、623 个不同阅读问题与命令行出处 |
| cloud/test/server.test.js 与 cloud/test/mcp.test.js，19 项 | 通过本地适配器复用服务端与官方客户端协议测试，包含访问控制、检索、审批、账户导出和重置 |

项目根目录运行下列命令。第一个命令只用包内文件。完整测试另需在开发副本安装 cloud 的开发依赖、Playwright 和 Chromium，可用 PLAYWRIGHT 指向 Playwright 模块，VC_BROWSER 指向 Chromium 可执行文件。VC_LOCAL=1 选择本机 SQLite 适配器。测试服务使用临时数据库。

```powershell
.\runtime\win-x64\node.exe --test tests/business.test.mjs
$env:VC_LOCAL='1'
.\runtime\win-x64\node.exe --test --test-concurrency=1 cloud/test/server.test.js cloud/test/mcp.test.js tests/business.test.mjs tests/local-ui.test.mjs tests/knowledge.test.mjs tests/links93.test.mjs tests/network94.test.mjs tests/program.test.mjs tests/site.test.cjs
```

## 对旧资料的处理

- [课文地址记录](external-links.json)从 courses.json 里提取非 GitHub 的 HTTP 和 HTTPS 超链接，去掉片段后去重，共 1957 个。与旧覆盖表的全站估计口径不同，不含全部资源目录。选取部分公共资料域名发出 664 次 HEAD 检查。274 条返回 200，330 条重定向，41 条返回 403，4 条未获得确定结果，15 条返回 404。对最后 15 条改用 GET 复查，1 条返回 200，其余 14 条在构建时转为普通文字。未检查的字段为 null，重定向未一律跟随。状态码不能证明内容准确。
- [设计案例记录](brand-pages.json)保存 31 条作品名、页面地址和读到的标题。原图商用授权、页面改版与素材版权需另行核对。图片内嵌范围见 [shadcn/ui](../assets/samples/shadcn/SOURCES.md) 和 [Fluent Emoji](../assets/modern/SOURCES.json)。
- 63 篇旧稿未附出处，已从发布的文章和检索移除。保留 [9.0 覆盖表](coverage.md)作为历史记录。旧工程的原始输入与许可文件中仍有历史资料。
- [逐课表](https://mephisto-ha.github.io/V-CSDN/ai/inspection.csv)的“来源及对照网址数”只统计本条展示的网址，其中包括技术对照文档。该值不代表所有外部资料都通过了访问、版本与授权检查。
- 另用 tests/sweep93.cjs 遍历 665 个课位，检查页面能打开、正文区可见、课程导航和知识网络入口存在、桌面是否溢出，记录页面异常。详见 [运行记录](sweep93.json)。每行按顺序记录课号、课程区域文字长度、旧阶段填报组件数量、页面溢出像素和课程导航标志。全量遍历只在 1366 像素宽执行，手机验收为抽样。
- 未逐篇校审全部课程及外链。没有实测教学中的每种外部开发工具、生产模型、GPU 集群、板卡和制板服务。不承诺接单、就业、论文发表、专利授权或收益。
