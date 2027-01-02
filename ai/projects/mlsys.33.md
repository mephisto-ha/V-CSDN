# GPU 硬件与推理成本

GPU · 推理计费 · 有效请求成本

把整机卡数、租用时长和没有请求的时间都列进成本。只用达到响应要求的请求作分母，再与同一批输入按 token 计费的账单比较。

[相关原理](https://mephisto-ha.github.io/V-CSDN/#l-mlsys.10) · [关联课](https://mephisto-ha.github.io/V-CSDN/#l-mlsys.34)

如何比较按卡时计费与按 token 计费的成本？

[打开课程](https://mephisto-ha.github.io/V-CSDN/#l-mlsys.33)

## 查阅顺序

- **硬件结构**　硬件原理 · GPU和其他加速卡
- **多卡同步**　多卡训练 · 数据同步
- **训练记录**　训练开销
- **用量测算**　调用计费

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 硬件原理 · [chapter_computational-performance/hardware.md](https://github.com/d2l-ai/d2l-zh/blob/e6b18ccea71451a55fcd861d7b96fddf2587b09a/chapter_computational-performance/hardware.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/a32418e477.json) · [d2l-ai/d2l-zh](https://github.com/d2l-ai/d2l-zh/tree/e6b18ccea71451a55fcd861d7b96fddf2587b09a) e6b18ccea7 · CC BY-SA 4.0 · MIT-0
- 多卡训练 · [chapter_computational-performance/multiple-gpus.md](https://github.com/d2l-ai/d2l-zh/blob/e6b18ccea71451a55fcd861d7b96fddf2587b09a/chapter_computational-performance/multiple-gpus.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/3589eb1bf8.json) · [d2l-ai/d2l-zh](https://github.com/d2l-ai/d2l-zh/tree/e6b18ccea71451a55fcd861d7b96fddf2587b09a) e6b18ccea7 · CC BY-SA 4.0 · MIT-0
- 训练开销 · [README.md](https://github.com/jingyaogong/minimind/blob/6c774d858ac7069e89c45c9968420438df8d0bb8/README.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/3d96a7fe8d.json) · [jingyaogong/minimind](https://github.com/jingyaogong/minimind/tree/6c774d858ac7069e89c45c9968420438df8d0bb8) 6c774d858a · Apache-2.0
- 调用计费
  - [阿里云百炼 · Qwen Plus 价格](https://help.aliyun.com/zh/model-studio/qwen-plus) · Qwen Plus · 输入 ≤ 128k · 普通模式 · 每百万 token


## 一台八卡机器空转一小时也要计费

### 公开标价快照

Lambda 的八卡配置按单卡小时标价。B300 SXM6 288 GB 为 9.50 美元，HGX B200 180 GB 为 7.69 美元，HGX H100 80 GB 为 4.59 美元。其他机型、卡数和税费另查。

### 核算

八卡 H100 整机每小时按此表是 36.72 美元。若运行两小时，计算费用是 73.44 美元。分母取通过质量和延迟要求的实际完成量。算例没有覆盖存储、带宽、运维或税费。

- [Lambda · GPU 按需价格](https://lambda.ai/instances)
- [vLLM · bench serve](https://docs.vllm.ai/en/stable/cli/bench/serve/)
