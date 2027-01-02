# 商城部署与 Nginx 配置

Nginx · Vue · 请求分发与回退

沿浏览器请求核对前端构建路径、代理匹配范围、应用路由与数据库依赖。只恢复静态资源能否解决故障，取决于旧页面是否仍能调用当前接口。

[相关原理](https://mephisto-ha.github.io/V-CSDN/#l-eng.7) · [关联课](https://mephisto-ha.github.io/V-CSDN/#l-eng.18)

项目从开发机迁到服务器后，请求经过哪些服务？

[打开课程](https://mephisto-ha.github.io/V-CSDN/#l-eng.19)

## 查阅顺序

- **打包**　部署架构 · 1.5.1.4 项目打包
- **入口配置**　Nginx · 1.6.2 nginx
- **服务定义**　Compose · L1 — <code>version: '3'</code>
- **项目评估**　项目评估

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 部署架构 · [doc/project.md](https://github.com/linlinjava/litemall/blob/a1ef964a718b7277925b19ea26afe78ea3a1d325/doc/project.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/aa3e545ff5.json) · [linlinjava/litemall](https://github.com/linlinjava/litemall/tree/a1ef964a718b7277925b19ea26afe78ea3a1d325) a1ef964a71 · MIT
- Nginx · [doc/project.md](https://github.com/linlinjava/litemall/blob/a1ef964a718b7277925b19ea26afe78ea3a1d325/doc/project.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/a4f6fcda0e.json) · [linlinjava/litemall](https://github.com/linlinjava/litemall/tree/a1ef964a718b7277925b19ea26afe78ea3a1d325) a1ef964a71 · MIT
- Compose · [docker/docker-compose.yml](https://github.com/linlinjava/litemall/blob/a1ef964a718b7277925b19ea26afe78ea3a1d325/docker/docker-compose.yml#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/42e9d6c632.json) · [linlinjava/litemall](https://github.com/linlinjava/litemall/tree/a1ef964a718b7277925b19ea26afe78ea3a1d325) a1ef964a71 · MIT
- 项目评估 · [doc/project.md](https://github.com/linlinjava/litemall/blob/a1ef964a718b7277925b19ea26afe78ea3a1d325/doc/project.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/0d3bc7e1ae.json) · [linlinjava/litemall](https://github.com/linlinjava/litemall/tree/a1ef964a718b7277925b19ea26afe78ea3a1d325) a1ef964a71 · MIT

## 版本发布

一条请求失败时，怎么判断应当回退哪一层？

从本课 Vue 构建产物和 Nginx 路径开始，对照后端路由、数据库变更和外部服务。把能重现失败的请求和预期状态放进 CI。发布前在副本上验证数据迁移与旧版应用是否兼容，避免只回滚容器镜像。

OpenTelemetry Demo 是另一个可运行的参考系统。用 Docker Compose 起服务后，选择一条请求沿 trace 查看耗时、错误与依赖。只有重复读、写入顺序或耗时数据支持时，再评估缓存和消息队列。记录重复消费时的处理方式。

### 交付核对

- 仓库版本、依赖锁与构建命令
- 前端入口、网关路径与后端接口
- 数据库兼容性与迁移结果
- 链路标识、失败样本与回退阈值
- 恢复步骤与回归证据

- [OpenTelemetry Demo](https://opentelemetry.io/docs/demo/docker-deployment/)
- [GitHub Actions 构建 Node 项目](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs)
