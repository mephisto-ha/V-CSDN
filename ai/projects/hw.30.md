# KiCad 版图、用料表与制板文件

KiCad · PCB · 连接器换型

购买清单只说明要买什么。将连接器位号同时对应到电路引脚、焊盘方向和外壳开孔，标出哪些文件在换件后必须重新生成。

[相关原理](https://mephisto-ha.github.io/V-CSDN/#l-hw.22) · [关联课](https://mephisto-ha.github.io/V-CSDN/#l-hw.31)

第二版改成 USB-C 后，旧物料表哪些条目要重新核对？

[打开课程](https://mephisto-ha.github.io/V-CSDN/#l-hw.30)

## 查阅顺序

- **修订记录**　作者修订记录 · L16 — <code>* DONE Update PCB to USB-C</code>
- **连接器**　PCB 布线
- **物料表**　原始用料表
- **制板边界**　板框 · L1 — <code>%TF.GenerationSoftware,KiCad,Pcbnew,5.1.9-73d0e3b20d~88~ubuntu20.10.1*%</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 原始用料表 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- PCB 布线 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- PCB 文件 · [hardware/micropad/micropad.kicad_pcb](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/hardware/micropad/micropad.kicad_pcb#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/1387d4fa42.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 板框 · [hardware/micropad/gerbers/micropad-Edge_Cuts.gbr](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/hardware/micropad/gerbers/micropad-Edge_Cuts.gbr#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/653a2c616c.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 顶层铜 · [hardware/micropad/gerbers/micropad-F_Cu.gbr](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/hardware/micropad/gerbers/micropad-F_Cu.gbr#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/05e9af5f9c.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 钻孔 · [hardware/micropad/gerbers/micropad-PTH.drl](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/hardware/micropad/gerbers/micropad-PTH.drl#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/d1aa2332b1.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 电路图 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 作者修订记录 · [TODO.org](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/TODO.org#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/f5e40b62a5.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 引脚配置 · [firmware/src/main.rs](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/firmware/src/main.rs#L202) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/572a0dee33.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT

## 制板交付

更换连接器会改变哪些生产文件？

以作者的 USB-C 修订记录为起点，在物料表找到旧料号，逐项核对原理图库符号、封装焊盘、固定脚与板边尺寸。把旧工程另存为转换副本后再进行新版 KiCad 检查，保留工具版本和规则配置。

KiCad 10 的命令行可跑 kicad-cli pcb drc，报告与板文件应来自同一提交。使用嘉立创 EDA 时按其生产文件导出指南生成 Gerber，再用独立查看器核对钻孔、阻焊、板框。把贴片坐标的朝向和替代料交给加工方确认。

### 交付核对

- 旧料号、替代料和封装修订
- 规则报告、例外与复核人
- Gerber、钻孔、BOM 和坐标文件版本
- 试装开孔与首板验收

- [KiCad 10 CLI](https://docs.kicad.org/10.0/en/cli/cli.html)
- [嘉立创 EDA 导出生产文件](https://prodocs.lceda.cn/cn/pcb/export-pcb-fabrication-file-gerber/)


## 把 Micropad 的生产文件方法迁移到 ESP32-S3

### 先分清器件

本课原件是 STM32 键盘。另做采集板时，对照乐鑫 KiCad 10 元件库中的 ESP32-S3-WROOM-1 模组封装，检查符号、焊盘编号、器件外形和禁布区。开发板排针与模组焊盘不能互换。

### 检查实物边界

对照乐鑫指南核对叠层、参考平面与天线附近布局，按实际料号选芯片或模组章节。把板框与外壳叠合，再用独立查看器复核铜层、钻孔和板框。

### 可重复出图

在 KiCad 的 Jobsets 里组织规则检查、绘图与导出任务，固定工程版本和输出目录。分别核对原理图与版图检查结果、钻孔文件和物料清单。用相同设置重跑，对比换件前后的差异。

- [Espressif · 元件库](https://github.com/espressif/kicad-libraries)
- [ESP32-S3-WROOM-1 封装文件](https://github.com/espressif/kicad-libraries/blob/main/footprints/Espressif.pretty/ESP32-S3-WROOM-1.kicad_mod)
- [ESP32-S3 · PCB 设计指南](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32s3/pcb-layout-design.html)
- [KiCad 10 · Jobsets](https://docs.kicad.org/10.0/en/kicad/kicad.html)
