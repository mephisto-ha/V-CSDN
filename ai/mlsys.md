# AI 系统（MLSys）

满足首字延迟要求时，每小时究竟能服务多少请求？　网页版 https://mephisto-ha.github.io/V-CSDN/#learn-mlsys

## 1 推理链路图

定义请求长度、延迟预算和可接受失败率。

阶段作品　推理链路图

验收方法　区分排队、预填充和逐步生成耗时。

- [AI 的历史与现状](../ai/l/ais-b754a9.md)　Apache-2.0
- [AI 发展驱动力](../ai/l/ais-e9b946.md)　Apache-2.0
- [AI 系统全栈架构](../ai/l/ais-acac66.md)　Apache-2.0
- [AI 系统与程序代码关系](../ai/l/ais-eb8256.md)　Apache-2.0
- [大模型的到来](../ai/l/ais-97a511.md)　Apache-2.0

## 2 显存预算

把预算换成显存、访存与算力量级。

阶段作品　显存预算

验收方法　拆开权重、缓存及运行时占用并与测量对照。

- [AI 计算模式（上）](../ai/l/ais-467bea.md)　Apache-2.0
- [关键设计指标](../ai/l/ais-dced4e.md)　Apache-2.0
- [核心计算之矩阵乘](../ai/l/ais-6fad23.md)　Apache-2.0
- [计算之比特位宽](../ai/l/ais-6f3c08.md)　Apache-2.0
- [GPU 工作原理](../ai/l/ais-fdb1ac.md)　Apache-2.0
- [为什么 GPU 适用于 AI](../ai/l/ais-fd365d.md)　Apache-2.0
- [GPU 架构与 CUDA 关系](../ai/l/ais-c9d61e.md)　Apache-2.0

## 3 梯度验证记录

追踪一份张量在训练和推理中的存活范围。

阶段作品　梯度验证记录

验收方法　用小输入比较自动求导与数值近似。

- [什么是微分](../ai/l/ais-4e40d4.md)　Apache-2.0
- [微分计算模式](../ai/l/ais-28cbe7.md)　Apache-2.0
- [动手实现自动微分](../ai/l/ais-cc117a.md)　Apache-2.0
- [动手实现 PyTorch 微分](../ai/l/ais-343662.md)　Apache-2.0

## 4 并行训练报告

改变并行方式，核对每卡占用和通信代价。

阶段作品　并行训练报告

验收方法　保持全局批量一致并比较通信开销。

- [分布式训练的并行方式](../ai/l/ais-cea7fc.md)　Apache-2.0
- [数据并行与分布式数据并行](../ai/l/ais-6de609.md)　Apache-2.0
- [混合精度与全分片数据并行](../ai/l/ais-e335fd.md)　Apache-2.0
- [张量并行](../ai/l/ais-ba7d06.md)　Apache-2.0
- [流水并行](../ai/l/ais-8620c7.md)　Apache-2.0
- [混合并行](../ai/l/ais-1a9273.md)　Apache-2.0

## 5 推理性能曲线

用同一批请求比较精度、缓存和吞吐的取舍。

阶段作品　推理性能曲线

验收方法　逐级增加请求率并记录首字延迟分位数。

- [推理部署与模型压缩](../ai/l/ais-dacac8.md)　Apache-2.0
- [推理流程全景](../ai/l/ais-eb6b2c.md)　Apache-2.0
- [推理系统架构](../ai/l/ais-9398dc.md)　Apache-2.0
- [压缩流程与模型选型](../ai/l/ais-68bfa7.md)　Apache-2.0
- [低比特量化原理](../ai/l/ais-18962a.md)　Apache-2.0
- [感知量化训练 QAT](../ai/l/ais-c1fb4b.md)　Apache-2.0
- [训练后量化与部署](../ai/l/ais-c15362.md)　Apache-2.0
- [模型剪枝](../ai/l/ais-236459.md)　Apache-2.0
- [知识蒸馏原理](../ai/l/ais-1240ef.md)　Apache-2.0

## 6 服务容量与租用报价

按 vLLM 实测达标请求数核算租用成本，列出可用机型和供应条件。

阶段作品　服务容量与租用报价

验收方法　以达标请求数计算单位成本并附报价日期。

- [vLLM 推理服务与性能评测](projects/mlsys.32.md)　项目原件与源码位置
- [GPU 硬件与推理成本](projects/mlsys.33.md)　项目原件与源码位置
- [H20 与 H200 的公开监管记录](projects/mlsys.34.md)　项目原件与源码位置
