# JOSS 的软件论文与同行评审

JOSS · Git · 研究软件评审

把稿件中的每个功能主张对应到仓库版本、复现命令和输出文件。评审人换到空目录仍能看到同一结果，软件贡献才有独立复核的依据。

[相关原理](https://mephisto-ha.github.io/V-CSDN/#l-research.5) · [关联课](https://mephisto-ha.github.io/V-CSDN/#l-research.11)

审稿人怎样核实一项研究软件的贡献？

[打开课程](https://mephisto-ha.github.io/V-CSDN/#l-research.10)

## 查阅顺序

- **论文样稿**　论文样稿
- **研究需求**　评审标准 · A statement of need
- **开发记录**　评审标准 · Development timeline
- **功能核验**　审稿表 · Functionality

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 论文样稿 · [docs/example_paper.md](https://github.com/openjournals/joss/blob/be1cc8a96c3737923cfb6e8928193828a570a801/docs/example_paper.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/96068eb902.json) · [openjournals/joss](https://github.com/openjournals/joss/tree/be1cc8a96c3737923cfb6e8928193828a570a801) be1cc8a96c · MIT
- 提交要求 · [docs/submitting.md](https://github.com/openjournals/joss/blob/be1cc8a96c3737923cfb6e8928193828a570a801/docs/submitting.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/807b093f6b.json) · [openjournals/joss](https://github.com/openjournals/joss/tree/be1cc8a96c3737923cfb6e8928193828a570a801) be1cc8a96c · MIT
- 评审标准 · [docs/review_criteria.md](https://github.com/openjournals/joss/blob/be1cc8a96c3737923cfb6e8928193828a570a801/docs/review_criteria.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/626c442fc7.json) · [openjournals/joss](https://github.com/openjournals/joss/tree/be1cc8a96c3737923cfb6e8928193828a570a801) be1cc8a96c · MIT
- 审稿表 · [docs/review_checklist.md](https://github.com/openjournals/joss/blob/be1cc8a96c3737923cfb6e8928193828a570a801/docs/review_checklist.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/87e484b460.json) · [openjournals/joss](https://github.com/openjournals/joss/tree/be1cc8a96c3737923cfb6e8928193828a570a801) be1cc8a96c · MIT
- 审稿人指南 · [docs/reviewer_guidelines.md](https://github.com/openjournals/joss/blob/be1cc8a96c3737923cfb6e8928193828a570a801/docs/reviewer_guidelines.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/1993e1225e.json) · [openjournals/joss](https://github.com/openjournals/joss/tree/be1cc8a96c3737923cfb6e8928193828a570a801) be1cc8a96c · MIT

## 研究协作

一项研究软件的贡献怎么交给合作者核查？

用本课的 JOSS 样稿定位研究需求。把实现、数据整理、可视化、复核分别关联到提交或工作记录。CRediT 可描述不同贡献，但不会替课题组决定作者顺序。联系研究组时附可复现结果、具体缺口和希望获取的资源。

公开评审能核对方法，资源承诺和署名还应查学校、项目与期刊的书面规定。企业数据、经费和未公开材料应单独确认可用范围。

### 交付核对

- 待验证结论与版本
- 贡献者及其证据
- 设备、经费或数据使用约定
- 复核人、反馈与修回记录

- [贡献角色](https://credit.niso.org/contributor-roles/)
- [JOSS 审稿要求](https://joss.readthedocs.io/en/latest/review_criteria.html)


## 研究原型和可供同行评审的软件差在哪里？

### 先看历史

JOSS 的投稿要求包括公开开发超过六个月及持续活动。临投稿才公开的仓库很难用一次代码导入证明持续维护。核对版本发布、公开问题和外部参与记录。

### 再看证据

打开本课论文样稿，在研究需求和已有工具对比处停下。用课内评审清单反查仓库能否独立安装、测试、复现实例。生成出相同形状的图表仍需核对数据划分和运行编号。

- [JOSS · 投稿要求](https://joss.readthedocs.io/en/latest/submitting.html#substantial-scholarly-effort)
- [GitHub · 参与开源项目](https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-open-source)
