# 经营看板的设计交接

shadcn/ui · 数据映射交接

打开下方看板入口源码。找到 SectionCards、ChartAreaInteractive 与 DataTable，查哪个显式接收 data。假设本次改动是净额扣除退款，写下还缺的日期、退款完成状态和聚合公式。用同一日的明细复算总额，查到差异再决定改前端还是改接口。

[相关原理](https://mephisto-ha.github.io/V-CSDN/#l-art.6) · [关联课](https://mephisto-ha.github.io/V-CSDN/#l-eng.17)

概览数字、趋势图与订单明细究竟用了哪一份数据？

[打开课程](https://mephisto-ha.github.io/V-CSDN/#l-art.9)

## 查阅顺序

## 研究依据

Walny 等 · IEEE TVCG · [Data Changes Everything: Challenges and Opportunities in Data Visualization Design Handoff](https://arxiv.org/pdf/1908.00192)

图表设计交付中的六项挑战、Edge Cases

研究团队回顾五个跨学科可视化项目，总结出数据变化、边界值、技术约束、数据驱动交互、映射沟通和迭代中保持映射一致六类问题。界面稿里一个静态数字没有交代这些关系。

| 研究提出的难点 | 本站看板需要核对的证据 |\n|---|---|
| 数据映射 | 明细字段与卡片统计公式 |
| 数据变化 | 日期改变后哪些组件刷新 |
| 极端输入 | 无订单、负值、超长金额的界面 |
| 设计交接 | 接口版本与回归样本 |

右列是对本地 shadcn/ui 范例的应用。研究团队没有评估这个范例。组件并列出现在同一入口文件，只能说明页面如何组合，无法证明它们读同一数据源。

## 数据映射与交接单

- 组件、输入字段与接口版本
- 日期、时区、退款及空值规则
- 明细复算和界面显示的差异

沿入口文件列出卡片、趋势图与表格的入参，给出能证明依赖关系的代码位置。找不到数据来源时列出下一份需要读取的文件。

[shadcn/ui 官方预览与示例](https://github.com/shadcn-ui/ui/tree/main/apps/v4/public/examples) · MIT

### 开源材料

- **经营看板与源码**　数据映射与交接单

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 数据映射与交接单


## 从 Figma 交接到真实组件

### 先取一个选区

在设计稿选中订单状态组件，读取框架、布局、变体与变量。在项目里找到对应的组件名、属性和值域。有 Code Connect 映射时检查它是否指向正在使用的组件版本。

### 从前端反查数据

在下面的看板入口搜索 DataTable、SectionCards 和 ChartAreaInteractive。只有 DataTable 的这一处调用显式传了 data。其余组件的输入仍需查实现，不能只凭相邻摆放就认定它们共享筛选条件。

- [Figma · MCP 与组件映射](https://developers.figma.com/docs/figma-mcp-server/mcp-vs-agent/)
- [litemall · 项目说明](https://github.com/linlinjava/litemall/blob/master/README.md?plain=1)
