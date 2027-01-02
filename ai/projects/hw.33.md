# 专利申请文件与公开条件

PCB · 技术交底 · 公开证据与技术差异

从现有电路挑出最接近的公开资料，逐项对照结构、连接方式和可测结果。把自己作出的修改与沿用的开源设计分开标记，并列出仍缺少的对照测量。

[相关原理](https://mephisto-ha.github.io/V-CSDN/#l-hw.21) · [关联课](https://mephisto-ha.github.io/V-CSDN/#l-hw.30)

怎样区分已公开的设计及申请文件需要说明的技术内容？

[打开课程](https://mephisto-ha.github.io/V-CSDN/#l-hw.33)

## 查阅顺序

- **法条**　专利法条文
- **已公开内容**　公开工程实例
- **电路**　PCB 布线
- **机械结构**　结构文件 · L151 — <code>module case() {</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 专利法条文
- 公开工程实例 · [README.md](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/README.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/24059bf4b3.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- PCB 布线 · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT
- 结构文件 · [hardware/case.scad](https://github.com/blakesmith/micropad/blob/7f9e0d7f4d5bea40027f659142c2137c538ae678/hardware/case.scad#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/cde16b6855.json) · [blakesmith/micropad](https://github.com/blakesmith/micropad/tree/7f9e0d7f4d5bea40027f659142c2137c538ae678) 7f9e0d7f4d · MIT

## 技术交底书

怎样把改板记录整理成可供代理人评审的材料？

把本课已公开的 Micropad 设计作为对照。USB-C 改动若已由原作者公开，必须保留公开出处。自己的方案要指出具体结构、信号路径或控制时序的不同，说明每处差异如何产生可观察的效果。

每条检索记录都保留检索式、日期、公开号和对应附图。对照组与改版组用相同输入，保留原始测量。先核对公开安排和权属。这里输出供复核的技术交底底稿，无法据此判断能否授权。

### 交付核对

- 技术名称、贡献人与权属约定
- 要解决的技术问题和适用条件
- 检索式、日期、公开号及段落
- 最接近方案的特征与限制
- 本方案的部件编号、连接和时序
- 逐项差异及作用机制
- 实施步骤、参数范围和替代方案
- 附图编号与原始工程文件
- 同条件实测、失败数据与局限
- 公开计划与待确认事项

- [国家知识产权局检索答复](https://www.cnipa.gov.cn/jact/front/mailpubdetail.do?sysid=12&transactId=541348)
- [专利检索及分析系统](https://pss-system.cponline.cnipa.gov.cn/)


## 技术交底材料怎样落到图纸上？

### 以外壳改孔为例

并排查看板框、开孔参数和连接器实物。先交代旧结构何处干涉，再定位涉及的尺寸和约束。保留改前改后图、测量条件与失败样件。单次试装成功无法证明公差范围。

### 区分工程记录和申请资料

国家知识产权局答复列出实用新型请求书、说明书、权利要求书、说明书附图、说明书摘要。本站底稿只整理技术事实。现有技术检索、发明人和权属核实、申请类型与保护范围应单独复核。不会凭样机或自动生成的文本判断可授权性。

- [国家知识产权局 · 实用新型申请答复](https://www.cnipa.gov.cn/art/2025/11/21/art_707_444.html)
- [KiCad 10 · Jobsets](https://docs.kicad.org/10.0/en/kicad/kicad.html)
