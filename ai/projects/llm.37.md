# MiniMind 模型结构与注意力机制

MiniMind · PyTorch · 注意力层输入输出

先从模型配置取出注意力头数和隐藏层宽度。沿输入投影、分头和输出投影记录形状。改动头数前列出会受影响的维度与权重。

[相关原理](https://mephisto-ha.github.io/V-CSDN/#l-llm.3) · [关联课](https://mephisto-ha.github.io/V-CSDN/#l-llm.38)

架构图里的注意力层在代码中接收和返回什么？

[打开课程](https://mephisto-ha.github.io/V-CSDN/#l-llm.37)

## 查阅顺序

- **模型配置**　架构图 · 模型配置
- **Attention**　Attention · L91 — <code>class Attention(nn.Module):</code>
- **层间连接**　模型层 · L183 — <code>class MiniMindBlock(nn.Module):</code>
- **独立梯度测试**　梯度测试 · L4 — <code>def test_sanity_check():</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 架构图 · [README.md](https://github.com/jingyaogong/minimind/blob/6c774d858ac7069e89c45c9968420438df8d0bb8/README.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/292b55b3a8.json) · [jingyaogong/minimind](https://github.com/jingyaogong/minimind/tree/6c774d858ac7069e89c45c9968420438df8d0bb8) 6c774d858a · Apache-2.0
- Attention · [model/model_minimind.py](https://github.com/jingyaogong/minimind/blob/6c774d858ac7069e89c45c9968420438df8d0bb8/model/model_minimind.py#L91) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/e6c2ad38ed.json) · [jingyaogong/minimind](https://github.com/jingyaogong/minimind/tree/6c774d858ac7069e89c45c9968420438df8d0bb8) 6c774d858a · Apache-2.0
- 模型层 · [model/model_minimind.py](https://github.com/jingyaogong/minimind/blob/6c774d858ac7069e89c45c9968420438df8d0bb8/model/model_minimind.py#L183) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/e6c2ad38ed.json) · [jingyaogong/minimind](https://github.com/jingyaogong/minimind/tree/6c774d858ac7069e89c45c9968420438df8d0bb8) 6c774d858a · Apache-2.0
- 自动微分 · [micrograd/engine.py](https://github.com/karpathy/micrograd/blob/7bc720e951fe422b8f8814aa5aa1b64121d26b4c/micrograd/engine.py#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/887ef6368b.json) · [karpathy/micrograd](https://github.com/karpathy/micrograd/tree/7bc720e951fe422b8f8814aa5aa1b64121d26b4c) 7bc720e951 · MIT
- 梯度测试 · [test/test_engine.py](https://github.com/karpathy/micrograd/blob/7bc720e951fe422b8f8814aa5aa1b64121d26b4c/test/test_engine.py#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/9e3aa922d3.json) · [karpathy/micrograd](https://github.com/karpathy/micrograd/tree/7bc720e951fe422b8f8814aa5aa1b64121d26b4c) 7bc720e951 · MIT
- 神经网络层 · [micrograd/nn.py](https://github.com/karpathy/micrograd/blob/7bc720e951fe422b8f8814aa5aa1b64121d26b4c/micrograd/nn.py#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/1306694da7.json) · [karpathy/micrograd](https://github.com/karpathy/micrograd/tree/7bc720e951fe422b8f8814aa5aa1b64121d26b4c) 7bc720e951 · MIT
