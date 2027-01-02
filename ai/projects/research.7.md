# Zotero 文献管理与笔记

Zotero · 从标识符追到引文

导入 DOI 后核对作者、出版年份和版本。引文要回到具体页码和上下文，保留支持结论的原文位置，便于合作者从笔记返回原始材料。

[相关原理](https://mephisto-ha.github.io/V-CSDN/#l-research.1) · [关联课](https://mephisto-ha.github.io/V-CSDN/#l-research.10)

如何把一条 DOI 变成可引用的笔记？

[打开课程](https://mephisto-ha.github.io/V-CSDN/#l-research.7)

## 查阅顺序

- **标识符导入**　快速开始 · 通过标识符添加条目
- **原文批注**　阅读笔记 · 管理注释
- **导出**　阅读笔记 · 导出笔记
- **引用**　快速开始 · 引用

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 快速开始 · [user-guide/quick-start.md](https://github.com/zotero-chinese/wiki/blob/bbe4a7d991f1482afd49cf4e9eaa1c2c6931149b/user-guide/quick-start.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/7a76a3e484.json) · [zotero-chinese/wiki](https://github.com/zotero-chinese/wiki/tree/bbe4a7d991f1482afd49cf4e9eaa1c2c6931149b) bbe4a7d991 · CC BY-SA 4.0
- 阅读笔记 · [user-guide/take-notes.md](https://github.com/zotero-chinese/wiki/blob/bbe4a7d991f1482afd49cf4e9eaa1c2c6931149b/user-guide/take-notes.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/9c1ba40d1f.json) · [zotero-chinese/wiki](https://github.com/zotero-chinese/wiki/tree/bbe4a7d991f1482afd49cf4e9eaa1c2c6931149b) bbe4a7d991 · CC BY-SA 4.0
- 论文中的引用 · [docs/example_paper.md](https://github.com/openjournals/joss/blob/be1cc8a96c3737923cfb6e8928193828a570a801/docs/example_paper.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/96068eb902.json) · [openjournals/joss](https://github.com/openjournals/joss/tree/be1cc8a96c3737923cfb6e8928193828a570a801) be1cc8a96c · MIT

## 可复现实验

文献批注怎样对应到实验结果？

在 Zotero 里选一条有 DOI 的论文，记录支持结论的页码和原文位置。用 marimo 的 Python 文件把输入、计算、展示分成独立单元。换一个数据子集，确认依赖单元更新后图表标题中的样本数也变了。把数据版本和运行入口跟图表一起提交到 Git。

marimo 可以将同一份笔记作为脚本或交互应用使用。复核人在新环境里应能重新得到表中一个具体数字。没有分发权的数据只提供来源和读取步骤。

### 交付核对

- DOI 与页码
- 输入版本和授权
- 复现命令与依赖
- 选定的数字、实际结果与差异

- [marimo 源码与示例](https://github.com/marimo-team/marimo)
- [Zotero 使用文档](https://github.com/zotero-chinese/wiki)
