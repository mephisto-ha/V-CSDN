# Python

每天收到的文件混有重复订单和坏行，怎样得到可复查的日结表？　网页版 https://mephisto-ha.github.io/V-CSDN/#learn-python

## 1 环境重建清单

从工作目录中挑一份脱敏文件，保存解释器与依赖版本。

阶段作品　环境重建清单

验收方法　用空虚拟环境验证一次启动。

- [Python 解释器与脚本的使用场景](../ai/l/py-b7d1c9.md)　PSF License 2.0
- [使用 Python 的解释器](../ai/l/py-9b5677.md)　PSF License 2.0
- [虚拟环境和包](../ai/l/py-e124e7.md)　PSF License 2.0

## 2 文件归类预览器

按订单号归组，先只输出重复记录和异常列。

阶段作品　文件归类预览器

验收方法　找出同名文件并保持源目录不变。

- [Python 速览](../ai/l/py-8800e1.md)　PSF License 2.0
- [更多控制流工具](../ai/l/py-2201c0.md)　PSF License 2.0
- [数据结构](../ai/l/py-e632eb.md)　PSF License 2.0

## 3 可恢复的批处理模块

把清洗规则拆成模块，保留原行号和失败原因。

阶段作品　可恢复的批处理模块

验收方法　让一条坏记录不影响其余输入。

- [模块](../ai/l/py-0eb9b3.md)　PSF License 2.0
- [输入与输出](../ai/l/py-2bca2d.md)　PSF License 2.0
- [错误和异常](../ai/l/py-07213a.md)　PSF License 2.0
- [类](../ai/l/py-e0bda8.md)　PSF License 2.0
- [浮点算术：问题和限制](../ai/l/py-f0d237.md)　PSF License 2.0

## 4 命令行报表

把参数、日志和 CSV 输出接入标准库，让同一批输入可以重跑。

阶段作品　命令行报表

验收方法　将同一组样本分别输出为 CSV 和 JSON 并核对。

- [标准库概览](../ai/l/py-36c721.md)　PSF License 2.0
- [标准库中的格式化、编码与多线程](../ai/l/py-eff7b5.md)　PSF License 2.0
- [Python 文档、包索引与标准库查询](../ai/l/py-d86111.md)　PSF License 2.0

## 5 可复查的日结报表

选择图表或 FastAPI 作为交付入口，两种入口共用同一份汇总结果。

阶段作品　可复查的日结报表

验收方法　从同一天的原始输入反算合计与坏行数。

- [操作系统调度与内存管理](../ai/a/os-sim.md)　站内示例源码，外部出处未列
- [FastAPI 商店后端](../ai/a/fastapi-shop.md)　站内示例源码，外部出处未列
- [机器学习算法实现](../ai/a/ml-scratch.md)　站内示例源码，外部出处未列
- [命令行智能体](../ai/a/agent-cli.md)　站内示例源码，外部出处未列
- [Matplotlib 科研图表规范](../ai/a/matplotlib-guide.md)　站内整理，来源见文末
