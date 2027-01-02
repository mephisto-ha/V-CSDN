# 大语言模型

效果差时应当改模型、数据、检索还是工具执行逻辑？　网页版 https://mephisto-ha.github.io/V-CSDN/#learn-llm

## 1 分词与上下文记录

区分模型结构、上下文表示与任务限制。

阶段作品　分词与上下文记录

验收方法　逐段统计中文、数字和代码的实际 token 数。

- [装好人工智能的学习环境：Python、Jupyter、PyTorch](../ai/a/python-ai-env.md)　站内整理，来源见文末
- [Transformers 能做什么？](../ai/l/hf-79203d.md)　Apache-2.0
- [Transformers 是如何工作的？](../ai/l/hf-630426.md)　Apache-2.0
- [“编码器”模型](../ai/l/hf-d9b0be.md)　Apache-2.0
- [“解码器”模型](../ai/l/hf-2d29be.md)　Apache-2.0
- [偏见和局限性](../ai/l/hf-47da28.md)　Apache-2.0

## 2 推理调用样本

用固定请求记录分词、截断和输出。

阶段作品　推理调用样本

验收方法　记录模型标识、输入参数和截断行为。

- [Pipeline 的内部](../ai/l/hf-4f404d.md)　Apache-2.0
- [模型](../ai/l/hf-35d26d.md)　Apache-2.0
- [Tokenizers](../ai/l/hf-d91fb4.md)　Apache-2.0
- [处理多个序列](../ai/l/hf-02a11f.md)　Apache-2.0
- [BPE tokenization 算法](../ai/l/hf-f067c3.md)　Apache-2.0

## 3 训练数据核查表

先用保留集确认错误类型，再判断是否值得微调。

阶段作品　训练数据核查表

验收方法　对照训练与验证集排查重复样本。

- [处理数据](../ai/l/hf-25f28f.md)　Apache-2.0
- [使用 Trainer API 微调模型](../ai/l/hf-6e3b5c.md)　Apache-2.0
- [一个完整的训练](../ai/l/hf-861032.md)　Apache-2.0
- [Datasets 的内存映射与流式读取](../ai/l/hf-78950c.md)　Apache-2.0
- [从头开始训练因果语言模型](../ai/l/hf-df2446.md)　Apache-2.0
- [面向函数调用的模型微调](../ai/l/hfa-018ce1.md)　Apache-2.0

## 4 可审计的工具调用

把外部操作写为有参数约束和返回值的工具。

阶段作品　可审计的工具调用

验收方法　验证拒绝授权时没有发生写入。

- [什么是智能体？](../ai/l/hfa-82ed81.md)　Apache-2.0
- [什么是工具？](../ai/l/hfa-c0fdca.md)　Apache-2.0
- [智能体的动作与观察循环](../ai/l/hfa-1196a3.md)　Apache-2.0
- [思维机制：内部推理与 ReAct 方法](../ai/l/hfa-95599b.md)　Apache-2.0
- [动作：使智能体能够与环境交互](../ai/l/hfa-3eeebb.md)　Apache-2.0
- [Observe: 整合反馈以反思和调整](../ai/l/hfa-51a9df.md)　Apache-2.0
- [函数调用与参数传递](../ai/l/hfa-ea79e0.md)　Apache-2.0
- [AI 智能体可观测性与评估](../ai/l/hfa-6caf7e.md)　Apache-2.0

## 5 框架选型表

让不同框架使用同一批测试请求和权限。

阶段作品　框架选型表

验收方法　固定任务、模型与预算并保留失败轨迹。

- [为什么选择 smolagents](../ai/l/hfa-173bfc.md)　Apache-2.0
- [构建使用代码的智能体](../ai/l/hfa-d38957.md)　Apache-2.0
- [多智能体系统](../ai/l/hfa-1f6c47.md)　Apache-2.0
- [什么是 LangGraph？](../ai/l/hfa-bcf7d0.md)　Apache-2.0
- [LangGraph 的核心构建模块](../ai/l/hfa-052525.md)　Apache-2.0
- [构建你的第一个 LangGraph](../ai/l/hfa-986084.md)　Apache-2.0
- [智能体增强检索生成（Agentic RAG）](../ai/l/hfa-b15dc8.md)　Apache-2.0

## 6 执行器与重试日志

给执行器增加审批、中止、重试与日志。

阶段作品　执行器与重试日志

验收方法　验证中断恢复不会重复提交操作。

- [命令行智能体](../ai/a/agent-cli.md)　站内示例源码，外部出处未列
- [Python 智能体结构](../ai/a/build-agent.md)　站内整理，来源见文末
- [DeepSeek Harness 的计划、技能与执行权限](../ai/a/dsh-guide.md)　站内整理，来源见文末
- [智能体读取外部资料时的权限边界](../ai/a/agent-security.md)　站内整理，来源见文末

## 7 模型发布说明

从 MiniMind 源码确认更新哪些参数，把模型变化和应用层变化分开评测。

阶段作品　模型发布说明

验收方法　列出权重版本、数据授权、基准和适用范围。

- [MiniMind 模型结构与注意力机制](projects/llm.37.md)　项目原件与源码位置
- [MiniMind 预训练与微调](projects/llm.38.md)　项目原件与源码位置
