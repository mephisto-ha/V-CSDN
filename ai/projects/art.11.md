# 视觉资产的局部审查

Fluent · AesEval · 视觉资产局部审查

把相机素材切到高对比版并缩至 24 像素。先指出镜头内圈、机身外轮廓与底色的具体问题，再用相同尺寸对照扁平版。若意见只有“需要高级感”，无法指定要改的元素，先退回补充位置和判据。交付时保留源文件、实际尺寸和可替代版本。

[相关原理](https://mephisto-ha.github.io/V-CSDN/#l-art.4) · [关联课](https://mephisto-ha.github.io/V-CSDN/#l-art.9)

模型说画面拥挤，问题具体落在哪一个元素？

[打开课程](https://mephisto-ha.github.io/V-CSDN/#l-art.11)

## 查阅顺序

## 研究依据

An 等 · 2026 · [Can Vision–Language Models Assess Graphic Design Aesthetics? A Benchmark, Evaluation, and Dataset Perspective](https://arxiv.org/html/2603.01083v1)

图 1、表 2、表 3

作者从 Crello 测试集中取 1200 份专业设计，用布局、字体、图形、色彩四类共十二项指标做评测。先判断有没有问题，再从候选区域里选择位置，最后单独测试精确定位。

| 表 2 的 GPT-4o 判断任务 | 准确率 |\n|---|---|
| 文字可辨性 | 75.06% |
| 字体层级 | 73.44% |
| 留白 | 65.97% |
| 对齐 | 46.88% |

这些数值来自同一行的不同指标，不是美观分。该研究还使用了受控改动，不能用准确率给一份新稿件估价。作者没有对下方微软图标进行评分。

## 多端视觉资产清单

- 素材文件及许可、使用位置和尺寸
- 需要修改的区域与观察依据
- 保留的版本及拒收其他版本的原因

每条审稿意见只写一个具体元素、可见问题和验证办法。把判断、候选位置与精确位置分开，无法定位就标为待人工复核。

[Fluent Emoji 源文件](https://github.com/microsoft/fluentui-emoji) · MIT

### 开源材料

- **多尺寸素材**　多端视觉资产清单

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 多端视觉资产清单


## 图标进入实际产品后还要交什么？

### 分层原件

在 Icon Composer 工作流里区分前景、背景与材质。用自己有权使用的矢量资产分别检查遮挡边界和光照变化。微软示例用于尺寸比较，不能据此判断某个图标采用了 Apple 的制作流程。

### 实现核对

在浅色、深色与高对比背景分别看最小显示尺寸。图标丢失细节时，优先比较轮廓与负形，再决定是否单独交付简化版本。

- [Apple · Icon Composer](https://developer.apple.com/icon-composer/)
- [Figma · MCP 与组件映射](https://developers.figma.com/docs/figma-mcp-server/mcp-vs-agent/)
