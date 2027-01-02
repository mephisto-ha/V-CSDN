# RAGFlow 论文切分与知识库检索

RAGFlow · RAG · 检索权限

同一个问题由两名权限不同的用户提出。记下检索前允许访问的文档集合，检查检索命中、答案和引用原文三处是否都在集合内。只检查最后一句回答会漏掉检索阶段的问题。

[相关原理](https://mephisto-ha.github.io/V-CSDN/#l-aiapp.5) · [关联课](https://mephisto-ha.github.io/V-CSDN/#l-aiapp.15)

采购要求里的权限和引用，在源码里由哪几行负责？

[打开课程](https://mephisto-ha.github.io/V-CSDN/#l-aiapp.16)

## 查阅顺序

- **采购要求**　采购与实现
- **过滤条件**　检索逻辑 · L55 — <code>def get_filters(self, req):</code>
- **相似度阈值**　检索逻辑 · L327 — <code>def floor_sim(score):</code>
- **补引用**　引用定位 · L196 — <code>thr = 0.63</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 采购与实现
- 系统设计 · [README_zh.md](https://github.com/infiniflow/ragflow/blob/1160b58b6e13cc11422c153f4124d682d87de67b/README_zh.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/c009b225c4.json) · [infiniflow/ragflow](https://github.com/infiniflow/ragflow/tree/1160b58b6e13cc11422c153f4124d682d87de67b) 1160b58b6e · Apache-2.0
- 论文切分 · [rag/app/paper.py](https://github.com/infiniflow/ragflow/blob/1160b58b6e13cc11422c153f4124d682d87de67b/rag/app/paper.py#L136) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/d9e7c988f1.json) · [infiniflow/ragflow](https://github.com/infiniflow/ragflow/tree/1160b58b6e13cc11422c153f4124d682d87de67b) 1160b58b6e · Apache-2.0
- 引用定位 · [rag/nlp/search.py](https://github.com/infiniflow/ragflow/blob/1160b58b6e13cc11422c153f4124d682d87de67b/rag/nlp/search.py#L147) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/32c71de5c7.json) · [infiniflow/ragflow](https://github.com/infiniflow/ragflow/tree/1160b58b6e13cc11422c153f4124d682d87de67b) 1160b58b6e · Apache-2.0
- 检索逻辑 · [rag/nlp/search.py](https://github.com/infiniflow/ragflow/blob/1160b58b6e13cc11422c153f4124d682d87de67b/rag/nlp/search.py#L293) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/32c71de5c7.json) · [infiniflow/ragflow](https://github.com/infiniflow/ragflow/tree/1160b58b6e13cc11422c153f4124d682d87de67b) 1160b58b6e · Apache-2.0
- 通用切分 · [rag/app/naive.py](https://github.com/infiniflow/ragflow/blob/1160b58b6e13cc11422c153f4124d682d87de67b/rag/app/naive.py#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/1eb87304b4.json) · [infiniflow/ragflow](https://github.com/infiniflow/ragflow/tree/1160b58b6e13cc11422c153f4124d682d87de67b) 1160b58b6e · Apache-2.0
- 采购记录
  - [对外经济贸易大学 · 应用经济学教研大模型知识库](https://www.ccgp.gov.cn/cggg/zygg/cjgg/202601/t20260120_26097049.htm) · 成交公告 · 2026.01 · 访问受限
  - [江苏省税务局 · 智能知识库优化服务](https://www.ccgp.gov.cn/cggg/zygg/cjgg/202510/t20251020_25533946.htm) · 成交公告 · 2025.10 · 访问受限

## 知识库验收

检索命中的段落能不能给当前用户看？

从本产品的 cloud/src/kb.js 追踪 spacesOf 与 search。先用个人库写一段带来源的材料，再创建范围更窄的只读令牌，核对正文和关系图是否都遵守同一份空间名单。命中相关段落和有足够证据回答是两种结果。

GraphRAG 研究用模型抽取结构信息，索引也有计算成本。这里实现的是可追溯的双链与标签网络。先用 CLI 的 search、read 和 graph 核对原始行号，再决定是否需要额外建模。若新增多智能体，分别记录其费用、冲突和最终由谁批准。

### 交付核对

- 使用者、角色与知识范围
- 测试问题与应引用的原文版本
- 无答案和无权限时的实际结果
- 单智能体和多智能体的代价
- 拒收条件和责任人

- [微软 GraphRAG](https://github.com/microsoft/graphrag)
- [Obsidian 链接规则](https://obsidian.md/help/Linking%20notes%20and%20files/Internal%20links)


## 知识库更新后怎样判断检索仍然可靠？

### 区分引用和相似

Obsidian 支持双链与 Markdown 文件链接。把明确链接、共同标签、同一课号和内容提及分开显示。片段相同不能证明两个文档相互引用。

### 复查授权

用一组可回答与缺证据的问题测试检索。对照返回的文档、版本和原文位置。删除授权后再查同一问题，不能在检索或关联结果中沿用失效权限。

- [Obsidian · 内部链接](https://help.obsidian.md/links)
