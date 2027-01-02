# H20 与 H200 的公开监管记录

GPU · vLLM · 部署可行性

把硬件支持、供应商库存、部署地区和公告生效时间分别取证。能运行代码与当地能否取得对应实例应在两栏分别回答。

[相关原理](https://mephisto-ha.github.io/V-CSDN/#l-mlsys.12) · [关联课](https://mephisto-ha.github.io/V-CSDN/#l-mlsys.32)

公告提及的芯片和软件支持列表分别能确认什么？

[打开课程](https://mephisto-ha.github.io/V-CSDN/#l-mlsys.34)

## 查阅顺序

- **公告时间**　公告记录
- **部署要求**　部署环境 · Requirements
- **服务价格**　调用计费

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 公告记录
- 部署环境 · [docs/source/getting_started/installation/gpu.md](https://github.com/vllm-project/vllm/blob/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d/docs/source/getting_started/installation/gpu.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/5508decec7.json) · [vllm-project/vllm](https://github.com/vllm-project/vllm/tree/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d) ba41cc90e8 · Apache-2.0
- 调用计费
  - [阿里云百炼 · Qwen Plus 价格](https://help.aliyun.com/zh/model-studio/qwen-plus) · Qwen Plus · 输入 ≤ 128k · 普通模式 · 每百万 token

## 算力预算

云上单卡报价能否作为本地采购依据？

下表来自 Lambda 实例页的八卡档，每个价格是每卡每小时美元数。按选定机型计算整机时间成本，另列存储、网络与空闲时段。部署地、实际可用区和卡型库存仍要向供应方确认。

美国 BIS 在 2026 年 1 月 13 日说明，符合条件的 H200、MI325X 等对华出口申请按个案审查。这里保留公告的历史边界。不能据此判断今天某笔交易一定可行，也不能将该公告直接套用到下表全部型号。实施前查最新原始法规及供应商条款。

### 交付核对

- 地区、机型与实际报价日期
- 模型、上下文和并发目标
- 实测吞吐与可接受延迟
- 供应约束与替代部署

- [Lambda 实例价目](https://lambda.ai/instances)
- [BIS 原始公告](https://www.bis.gov/press-release/department-commerce-revises-license-review-policy-semiconductors-exported-china)


## 设备公告怎样影响项目选型？

### 历史政策节点

美国 BIS 在 2026 年 1 月 13 日说明，H200、MI325X 和同类产品向中国出口的许可申请在符合指定安全条件时逐案审查。这份历史公告无法证明当前某个客户或订单符合条件。

### 工程侧核实

项目排期以供应商的书面可用区、合规确认、显存和实测性能为准。把公开价格、可订购性和项目可用性分开核实。涉及具体交易时复核最新正式规定。

- [BIS · 2026 年 1 月 13 日公告](https://www.bis.gov/press-release/department-commerce-revises-license-review-policy-semiconductors-exported-china)
- [Lambda · GPU 按需价格](https://lambda.ai/instances)
