# Python 后端与爬虫

从表单写入到外部接口读取，怎样保证数据和权限一致？　网页版 https://mephisto-ha.github.io/V-CSDN/#learn-pyweb

## 1 后端启动环境

冻结 Python 与数据库环境。

阶段作品　后端启动环境

验收方法　用空目录启动并验证缺失配置的提示。

- [使用 Python 的解释器](../ai/l/py-9b5677.md)　PSF License 2.0
- [虚拟环境和包](../ai/l/py-e124e7.md)　PSF License 2.0
- [初识 Django](../ai/l/dj-29616b.md)　BSD-3-Clause
- [快速安装指南](../ai/l/dj-85512a.md)　BSD-3-Clause

## 2 投票结果页

用投票站点确定模型、表单和写入规则。

阶段作品　投票结果页

验收方法　核对关闭后的提交与历史结果。

- [编写你的第一个 Django 应用，第 1 部分](../ai/l/dj-fa75cc.md)　BSD-3-Clause
- [编写你的第一个 Django 应用，第 2 部分](../ai/l/dj-8507f0.md)　BSD-3-Clause
- [编写你的第一个 Django 应用，第 3 部分](../ai/l/dj-b5422c.md)　BSD-3-Clause
- [编写你的第一个 Django 应用，第 4 部分](../ai/l/dj-aed995.md)　BSD-3-Clause
- [编写你的第一个 Django 应用，第 5 部分](../ai/l/dj-d6c8a1.md)　BSD-3-Clause
- [编写你的第一个 Django 应用，第 6 部分](../ai/l/dj-e50edb.md)　BSD-3-Clause
- [编写你的第一个 Django 应用，第 7 部分](../ai/l/dj-e6f381.md)　BSD-3-Clause

## 3 接口契约与测试

用接口暴露同一类数据，复核身份和响应字段。

阶段作品　接口契约与测试

验收方法　覆盖非法输入和重复请求的响应。

- [FastAPI 实战：写一个带校验、权限和测试的接口](../ai/a/fastapi-crud.md)　站内整理，来源见文末
- [FastAPI 商店后端](../ai/a/fastapi-shop.md)　站内示例源码，外部出处未列

## 4 授权数据导入器

对获准使用的数据做可重跑的导入，登记来源和重复项。

阶段作品　授权数据导入器

验收方法　在允许使用的样本上校验去重及来源记录。

- [网页采集规范与请求频率](../ai/a/web-crawler.md)　站内整理，来源见文末

## 5 服务发布清单

打包服务，验证迁移、健康检查和旧版本恢复。

阶段作品　服务发布清单

验收方法　检查代理路径、进程重启、日志和版本回退。

- [Dockerfile 最佳实践](../ai/l/dk-09ffae.md)　CC BY-SA 4.0
- [Docker Compose](../ai/l/dk-84d515.md)　CC BY-SA 4.0
- [Docker Cheat Sheet](../ai/l/dk-45ef58.md)　CC BY-SA 4.0
- [Docker 部署与回滚](../ai/a/docker-deploy.md)　站内整理，来源见文末
