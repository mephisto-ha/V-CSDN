# GitHub Pages 维护

网页从 `gh-pages` 分支根目录发布。`main` 保留完整工程。两个分支独立更新。此站仅用于静态试用。

在干净的源码目录执行 `npm ci --prefix source` 和 `node ops/pages.mjs`。打包脚本会拒绝覆盖非空的 `dist-pages`。浏览器测试需要 Playwright 与 Chromium。可使用 `PLAYWRIGHT` 和 `VC_BROWSER` 指定本机模块与浏览器的绝对路径。

```sh
node tests/pages.cjs
node tests/pages.cjs https://mephisto-ha.github.io/V-CSDN/
```

第一个命令在临时端口模拟子路径，第二个命令访问线上网页。测试在独立浏览器配置中创建临时本机笔记，不写入服务器。

更新时只将 `dist-pages` 中的文件同步到独立的 `gh-pages` 工作区。检查删除清单，确认根目录有 `.nojekyll`，确认未包含数据库、运行库、令牌、个人笔记和环境文件。提交并正常推送。核对 Pages 构建所用提交及线上 `web/version.json` 后再运行公网测试。

如需回退，先定位最后一次验证通过的网页提交，在新提交中还原那一版网页文件并复测。源码分支独立处理。不要改写公开历史。首次由 8.1 迁到静态分支时，旧网站快照位于 `eafb87e`，只提取网页和所需资源。
