# vLLM 推理服务与性能评测

vLLM · HTTP · 服务延迟

用户等待第一段输出和整段生成结束是两个时间点。把客户端记录与服务端日志按请求对应，固定输入和输出长度后比较排队与生成时间。

[相关原理](https://mephisto-ha.github.io/V-CSDN/#l-mlsys.24) · [关联课](https://mephisto-ha.github.io/V-CSDN/#l-mlsys.33)

调用方感知的延迟如何从服务端和压测端分别观察？

[打开课程](https://mephisto-ha.github.io/V-CSDN/#l-mlsys.32)

## 查阅顺序

- **启动服务**　启动服务 · OpenAI-Compatible Server
- **指标接口**　服务指标
- **计算公式**　指标计算 · L137 — <code>def calculate_metrics(</code>
- **分块预填充**　性能优化 · Chunked Prefill

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 启动服务 · [docs/source/getting_started/quickstart.md](https://github.com/vllm-project/vllm/blob/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d/docs/source/getting_started/quickstart.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/2d5728be4e.json) · [vllm-project/vllm](https://github.com/vllm-project/vllm/tree/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d) ba41cc90e8 · Apache-2.0
- 离线示例 · [examples/offline_inference/basic/basic.py](https://github.com/vllm-project/vllm/blob/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d/examples/offline_inference/basic/basic.py#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/74e5e6420c.json) · [vllm-project/vllm](https://github.com/vllm-project/vllm/tree/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d) ba41cc90e8 · Apache-2.0
- 性能优化 · [docs/source/performance/optimization.md](https://github.com/vllm-project/vllm/blob/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d/docs/source/performance/optimization.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/b4420f5fa8.json) · [vllm-project/vllm](https://github.com/vllm-project/vllm/tree/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d) ba41cc90e8 · Apache-2.0
- 服务指标 · [docs/source/serving/metrics.md](https://github.com/vllm-project/vllm/blob/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d/docs/source/serving/metrics.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/363765805e.json) · [vllm-project/vllm](https://github.com/vllm-project/vllm/tree/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d) ba41cc90e8 · Apache-2.0
- 指标计算 · [benchmarks/benchmark_serving.py](https://github.com/vllm-project/vllm/blob/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d/benchmarks/benchmark_serving.py#L137) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/0b40943b14.json) · [vllm-project/vllm](https://github.com/vllm-project/vllm/tree/ba41cc90e8ef7f236347b2f1599eec2cbb9e1f0d) ba41cc90e8 · Apache-2.0

## 推理服务基准

能否把一次吞吐测试用于线上容量承诺？

原文件对应 vLLM v0.8.5，保留这个版本以便复核。换到其他版本时先保存 vllm --version 和 vllm bench serve --help 的输出，按同版本说明确认后端、模型、输入长度、输出上限和请求率。先预热，再按并发逐步增加请求。

记录成功数、拒绝数、首字延迟分位数、每秒完成请求和实际输出 token。把满足延迟门槛的请求作为有效分母。换模型、精度或上下文长度后重测，模型权重占用不能代表全部显存。

### 交付核对

- vLLM、驱动、精度与模型版本
- 请求集和预热条件
- 并发、首字延迟与失败比例
- 有效请求数、输出量和成本

- [基准命令](https://docs.vllm.ai/en/latest/cli/bench/serve/)
- [参数扫描](https://docs.vllm.ai/en/stable/benchmarking/sweeps/)
- [发行记录](https://github.com/vllm-project/vllm/releases)


## 怎样读一份 vLLM 吞吐报告？

### 区分发起速率与在途请求

vllm bench serve 的 request-rate 约束发起节奏，最大并发约束同时在途的请求。延迟升高时观察实际完成数，不能拿设置的请求率当作吞吐。

### 可比较的测量

固定模型版本、输入和生成长度、采样设置与机器数量。分别保留首字延迟、端到端延迟的分位数以及成功完成的请求数。用同一组问答复查输出质量。

- [vLLM · bench serve](https://docs.vllm.ai/en/stable/cli/bench/serve/)
- [Lambda · GPU 按需价格](https://lambda.ai/instances)
