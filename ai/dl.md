# 深度学习与 PyTorch

换网络结构后，改善来自模型还是训练条件变了？　网页版 https://mephisto-ha.github.io/V-CSDN/#learn-dl

## 1 训练环境清单

固定设备与可重建环境。

阶段作品　训练环境清单

验收方法　记录框架、设备与同一输入的输出形状。

- [装好人工智能的学习环境：Python、Jupyter、PyTorch](../ai/a/python-ai-env.md)　站内整理，来源见文末

## 2 基线网络

训练简单基线，保存数据划分和验证曲线。

阶段作品　基线网络

验收方法　用小样本核对损失和标签映射。

- [线性回归](../ai/l/d2l-a428f6.md)　Apache-2.0
- [线性回归的从零开始实现](../ai/l/d2l-44016a.md)　Apache-2.0
- [softmax回归](../ai/l/d2l-220ce0.md)　Apache-2.0
- [softmax回归的从零开始实现](../ai/l/d2l-824674.md)　Apache-2.0
- [多层感知机](../ai/l/d2l-41f66c.md)　Apache-2.0
- [多层感知机的从零开始实现](../ai/l/d2l-6b8aa5.md)　Apache-2.0
- [模型选择、欠拟合和过拟合](../ai/l/d2l-f1c35c.md)　Apache-2.0
- [权重衰减](../ai/l/d2l-e25d33.md)　Apache-2.0
- [暂退法（Dropout）](../ai/l/d2l-561ccf.md)　Apache-2.0
- [前向传播、反向传播和计算图](../ai/l/d2l-df7b3c.md)　Apache-2.0

## 3 训练恢复脚本

分离模型、参数和设备设置，验证检查点恢复。

阶段作品　训练恢复脚本

验收方法　从检查点恢复并对照优化器状态与步数。

- [层和块](../ai/l/d2l-2e6c68.md)　Apache-2.0
- [参数管理](../ai/l/d2l-b93df4.md)　Apache-2.0
- [GPU](../ai/l/d2l-3840a6.md)　Apache-2.0

## 4 图像误判样本册

图像任务对照卷积结构与简单基线的错误样本。

阶段作品　图像误判样本册

验收方法　核查预处理、类别不平衡和错误分布。

- [图像卷积](../ai/l/d2l-8fb137.md)　Apache-2.0
- [汇聚层](../ai/l/d2l-dece0c.md)　Apache-2.0
- [卷积神经网络（LeNet）](../ai/l/d2l-880630.md)　Apache-2.0
- [残差网络（ResNet）](../ai/l/d2l-8b2bd8.md)　Apache-2.0

## 5 序列模型评测记录

序列任务对照填充、掩码和注意力，另建可比基线。

阶段作品　序列模型评测记录

验收方法　比较不同输入长度和填充策略下的结果。

- [序列模型](../ai/l/d2l-7672f7.md)　Apache-2.0
- [循环神经网络](../ai/l/d2l-5a69dc.md)　Apache-2.0
- [注意力提示](../ai/l/d2l-09c464.md)　Apache-2.0
- [注意力评分函数与掩蔽 softmax](../ai/l/d2l-0f8bea.md)　Apache-2.0
- [多头注意力](../ai/l/d2l-242c43.md)　Apache-2.0
- [自注意力和位置编码](../ai/l/d2l-79cb23.md)　Apache-2.0
- [Transformer 编码器与解码器的注意力机制](../ai/l/d2l-9b537e.md)　Apache-2.0

## 6 模型演示档案

按自己的数据类型决定是否采用其他结构，写明新增资源和未验证的假设。

阶段作品　模型演示档案

验收方法　标明任务边界、计算开销和典型失败输入。

- [图神经网络与扩散模型实验](../ai/a/gnn-diffusion.md)　站内整理，来源见文末
- [具身智能入门：从 VLA 到世界模型](../ai/a/embodied-ai.md)　站内整理，来源见文末
