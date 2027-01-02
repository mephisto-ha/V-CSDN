# 单片机与物联网

从旋钮读数到下一版 PCB，怎样证明偏差来自采样还是硬件？　网页版 https://mephisto-ha.github.io/V-CSDN/#learn-hw

## 1 可分享的仿真工程

在仿真台保存引脚映射与输入变化曲线。

阶段作品　可分享的仿真工程

验收方法　导出后重新打开，核对引脚与输出状态。

- [九种技术图的符号与连接关系](../ai/a/how-to-read-diagrams.md)　站内整理，来源见文末
- [开发板选型](../ai/a/hw-boards.md)　站内整理，来源见文末

## 2 传感器数据字典

把原始码值、单位、量程与采样周期写成数据字典。

阶段作品　传感器数据字典

验收方法　明确量程、单位、采样周期及缺失值。

- [物联网简介](../ai/l/iot-0cacca.md)　MIT
- [深入了解物联网](../ai/l/iot-cee8ae.md)　MIT
- [使用传感器和执行器与物理世界交互](../ai/l/iot-c1718c.md)　MIT
- [制作一个夜灯 - 虚拟物联网硬件](../ai/l/iot-c2f681.md)　MIT
- [制作一个夜灯 - Raspberry Pi](../ai/l/iot-629752.md)　MIT
- [将设备连接到互联网](../ai/l/iot-2e8828.md)　MIT

## 3 灌溉控制记录

沿用传感器输入，确定缺测和越界情况下的输出状态。

阶段作品　灌溉控制记录

验收方法　在仿真中验证缺测时是否停止输出。

- [使用物联网预测植物生长](../ai/l/iot-346e04.md)　MIT
- [测量温度 - 树莓派](../ai/l/iot-74a654.md)　MIT
- [检测土壤湿度](../ai/l/iot-603bca.md)　MIT
- [自动植物浇水](../ai/l/iot-7b6f5c.md)　MIT
- [保持植物安全](../ai/l/iot-1489a6.md)　MIT

## 4 ESP-IDF 工程清单

在 ESP-IDF 中重建采样工程，保留目标芯片与编译日志。

阶段作品　ESP-IDF 工程清单

验收方法　保留目标芯片、配置和构建日志，区分编译与实测。

- [ESP-IDF 开发环境与首次构建](../ai/l/idf-6a992d.md)　Apache-2.0
- [在 Windows 上安装 ESP-IDF 及工具链](../ai/l/idf-c6b4c3.md)　Apache-2.0
- [在 Windows 上通过命令行构建项目](../ai/l/idf-73d8a5.md)　Apache-2.0
- [与 ESP32 创建串口连接](../ai/l/idf-9d26b6.md)　Apache-2.0
- [烧录故障排除](../ai/l/idf-2cda27.md)　Apache-2.0

## 5 连接器替换方案

把异常定位到接线、供电、封装或固件配置，反查器件位号。

阶段作品　连接器替换方案

验收方法　对照封装方向、丝印和外壳开孔。

- [常见模块的接线与接口](../ai/a/hw-modules.md)　站内整理，来源见文末
- [硬件故障定位与常用仪表](../ai/a/hw-debug.md)　站内整理，来源见文末
- [硬件设计与运行可靠性](../ai/a/hw-design.md)　站内整理，来源见文末
- [电路板设计流程：从原理图到能下单的文件](../ai/a/pcb-design.md)　站内整理，来源见文末
- [ESP32 入门：用 MicroPython 做一个联网温度计](../ai/a/esp32-micropython.md)　站内整理，来源见文末

## 6 固件发布包

为固件记录板号、串口观测与可回退的版本。

阶段作品　固件发布包

验收方法　列出板号、引脚映射、构建产物与回退版本。

- [ESP32 温度站](../ai/a/esp32-station.md)　站内示例源码，外部出处未列
- [Arduino 避障小车](../ai/a/arduino-car.md)　站内示例源码，外部出处未列
- [STM32 裸机串口](../ai/a/stm32-bare.md)　站内示例源码，外部出处未列
- [电路与单片机考点：分析方法、定时器、通信与中断](../ai/a/exam-mcu.md)　站内整理，来源见文末

## 7 打样包和技术交底

借 Micropad 看板框和换件，再对照 Pico 与 ESP-IDF 采样。交付自己的改版图、生产文件差异和技术交底依据。

阶段作品　打样包和技术交底

验收方法　将测量证据对应到原理图位号和技术差异表。

- [Micropad 键盘的 STM32 电路与器件](projects/hw.28.md)　项目原件与源码位置
- [旋转编码器与 USB 媒体按键固件](projects/hw.29.md)　项目原件与源码位置
- [KiCad 版图、用料表与制板文件](projects/hw.30.md)　项目原件与源码位置
- [Micropad 的 OpenSCAD 外壳与板框](projects/hw.31.md)　项目原件与源码位置
- [ESP-IDF 外设工程与板级测试](projects/hw.32.md)　项目原件与源码位置
- [专利申请文件与公开条件](projects/hw.33.md)　项目原件与源码位置
