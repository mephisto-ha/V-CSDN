# 参数造型与外壳交接

OpenSCAD · 参数化造型

打开 Micropad 原件。把第 16 行的间距参数对应到第 24 行的顶板尺寸，再到第 132 行附近找建模操作。只改变一项间距，重新核对最外侧开孔到板边的距离和接口避让。没有实物时，验收栏只能填模型尺寸，不能填已装配。

[相关原理](https://mephisto-ha.github.io/V-CSDN/#l-hw.31) · [关联课](https://mephisto-ha.github.io/V-CSDN/#l-hw.30)

顶板开孔如何随按键间距变化？

[打开课程](https://mephisto-ha.github.io/V-CSDN/#l-art.10)

## 查阅顺序

## 研究依据

Singh 等 · 2026 · [CADEngBench: It Looks Like CAD, but Does It Work? Evaluating Parametric Design, Assembly Reasoning, and Physics Simulation](https://arxiv.org/html/2608.09296v1)

图 1、L0 与 L1、表中 CADEngBench-P 部分

作者把单零件参数化设计和装配关系分成两条评测线。单零件评测先检查程序与实体是否有效，再检查工程要求、参数修改等能力。下表是论文所列默认参数下的两个层次。

| 论文系统名 | L0 程序与实体有效 | L1 工程要求与制造条件 |\n|---|---|---|
| GPT-5.2 | 41.3% | 22.0% |
| Claude 4.5 | 58.0% | 28.3% |

数字只适用于该论文的任务、输入与判据。这里使用 OpenSCAD 阅读一个实际外壳，论文的生成任务使用 CadQuery。不同工具间不能照搬通过率，L1 也不等同于实物装配验收。

## 尺寸变更记录

- 原参数与预期联动的尺寸
- 模型中发生变化和未变化的部位
- 实体装配还需要测量的间隙

沿参数引用位置列出受影响的尺寸表达式。给出可核对的行号，把程序生成成功、几何符合要求和实体装配分开报告。

- **间距**　建模源码 · L16 — <code>switch_cutout_1u_width = 14.0;</code>
- **顶板尺寸**　建模源码 · L24 — <code>top_plate_width = (((row_count * switch_cutout_1u_pitch) + top_plate_padding_top_bottom) * 1.854) + 1.5;</code>
- **建模操作**　建模源码 · L132 — <code>module top_plate(height=0) {</code>
- **作者修订记录**　作者修订记录 · L22 — <code>* DONE Solve top plate spacing issue</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 建模源码 · [hardware/case.scad](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/hardware/case.scad#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/cde16b6855.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- PCB 布线 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 原始用料表 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 电路图 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 作者修订记录 · [TODO.org](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/TODO.org#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/f5e40b62a5.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
