# V-CSDN 9.4

[9.4 更新说明](UPGRADE-9.4.md) · [实验与课程阅读](https://mephisto-ha.github.io/V-CSDN/review/) · [实验运行器](labs/run.py)

210 个课位附带程序、执行环境与输出记录。数据库实验仅限隔离的 MySQL 测试实例。网页展示已有记录，不会连接读者的数据库。

[在线使用](https://mephisto-ha.github.io/V-CSDN/) · [课程](https://mephisto-ha.github.io/V-CSDN/#learn) · [知识库](https://mephisto-ha.github.io/V-CSDN/#kb-curated) · [知识网络](https://mephisto-ha.github.io/V-CSDN/#graph) · [源码导读](CODEMAP.md) · [审阅指南](REVIEW.md)

GitHub Pages 提供静态试用版。无需账号，课程和工具直接开放。学习记录、私人笔记保存在当前浏览器，换设备前请导出备份。试用站未部署账号、支付、企业空间、会员服务和管理后台。

### 从一次退款读代码

打开[课程资料](https://mephisto-ha.github.io/V-CSDN/#kb-curated)，选退款问题，点「请求退款 · L128」查看源文件。再对照[订单状态与退款实现](https://mephisto-ha.github.io/V-CSDN/#l-eng.18)和[相关概念](https://mephisto-ha.github.io/V-CSDN/#graph-eng.18)。注意区分发出退款请求、支付方确认与库存恢复的时点。

[使用说明](USAGE.md) · [课序与阶段成果](docs/paths.md) · [设计研究](docs/design-papers.md) · [已知限制](docs/acceptance93.md) · [本机验收记录](docs/verification.md)

### 构建静态网页

`main` 保存源码，`gh-pages` 保存网页。使用 Node.js 24，在仓库根目录运行以下命令。

```sh
npm ci --prefix source
node ops/pages.mjs
python -m http.server 8080 --bind 127.0.0.1 --directory dist-pages
```

浏览器访问 [本机预览](http://127.0.0.1:8080/)。为防误覆盖，再次打包前请先移走旧的 `dist-pages`。发布只需要这个目录内的文件，保留 `.nojekyll`。不要把整个源码目录设为网站根目录。

[静态版维护与回退](ops/release.md) · [静态版浏览器测试](tests/pages.cjs)

### 本地开发与索引

以下命令在仓库根目录生成常规版的 `web/`、`ai/` 和 `offline.html`。它们不进入 Git。只读命令无需运行账号服务。

```sh
node source/build.cjs
node cli/vcsdn.mjs courses eng.18
node cli/vcsdn.mjs related eng.18
node cli/vcsdn.mjs lookup 退款
node cli/vcsdn.mjs vault ./examples/vault
```

若需开发本机服务，在常规构建后运行 `node local/server.mjs`，默认端口为 8787。建议将 `VC_DATA` 指向单独的测试目录，避免误用已有的本机数据。详见[本机版说明](ops/local-business.md)。源码含服务端实现，公开站点未连接此服务。

### 资料与许可

本站将同一份材料用于不同课位。665 个课位共用 623 份材料，详见[逐课索引](https://mephisto-ha.github.io/V-CSDN/ai/inspection.csv)。页面自动检查只能确认页面行为。来源、译文、工程版本、资料适用范围仍需逐项核对。

本站自有代码按 [MIT](LICENSE) 许可。课程译文、示例、图片、视频、字体、第三方库与商标按其各自条款使用。请查阅 [SOURCES.md](SOURCES.md)、[课程来源](docs/credits.md)和 [LICENSES.txt](LICENSES.txt)，不要将站点代码许可扩展到全部素材。
