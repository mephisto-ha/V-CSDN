# 产品设计与写作的研究资料

原文以所列版本为准，包含预印本。论文没有测试本站项目。课内案例、审稿要求和交接表由本站编排，测量结果和所用工具见各课。

## [art.1　提案前的需求拆分](https://mephisto-ha.github.io/V-CSDN/#l-art.1)

Kikuchi 与 Ogawa · 2026　[Brief2Design: A Multi-phased, Compositional Approach to Prompt-based Graphic Design](https://arxiv.org/html/2604.11019v1)

图 1、图 8–9、§7.1–7.3

作者先访谈 6 名职业设计师，再让 12 名设计师分别使用分步工具和对话工具。分步工具把需求、元素备选和整体组合拆开。先看图 1 中哪些信息在选定元素后还能单独修改。

分步流程提高了提示词的多样性，图像多样性并未显示相应优势。仅统计已完成任务，两种条件下的完成用时差异均未达到显著水平。有人不熟悉提交操作，完成率也受界面影响。

## [art.2　作者声音与协作编辑](https://mephisto-ha.github.io/V-CSDN/#l-art.2)

Ippolito 等 · 2022　[Creative Writing with an AI-Powered Writing Assistant: Perspectives from Professional Writers](https://arxiv.org/pdf/2211.05030)

第 2 页研究设计、§7.1

研究邀请 13 名已有出版经历的作者，历时 8 周。材料包括工作日志和访谈。研究者问作者怎样使用工具、留下了哪些文字，以及哪里需要作者重新接管。

这项研究提供的是职业作者的经验，不能据此计算今天的模型能节省几成工时。阅读 §7.1 时注意作者如何描述那种“语气不对”的感觉。

## [art.3　标题对选题的影响](https://mephisto-ha.github.io/V-CSDN/#l-art.3)

Marco 等 · EMNLP 2024　[Pron vs Prompt: Can Large Language Models already Challenge a World-Class Fiction Author at Creative Text Writing?](https://aclanthology.org/2024.emnlp-main.1096/)

摘要、研究设计与专家评价表

作者让小说家 Patricio Pron 和 GPT-4 各提出 30 个标题，双方都用自己和对方的标题创作。文学评论者和研究者按评价表阅读文本。题目的来源与正文作者因此可以分开考虑。

这项比较中，GPT-4 使用作家拟定的标题时，创造力评价较好。研究比较特定作者、语言和模型，没有测量广告点击或购买行为。

## [art.4　插画的色彩面积与位置](https://mephisto-ha.github.io/V-CSDN/#l-art.4)

Shi 等 · CHI 2024　[Exploring Interactive Color Palettes for Abstraction-Driven Exploratory Image Colorization](https://arxiv.org/html/2403.02202v1)

图 1、§6.5.1、§6.5.2

论文比较等宽色条、按面积占比排列的色条和保留空间关系的色块。第一种只保留颜色集合，第二种还能看面积，第三种让相邻关系可见。它们适合回答不同的问题。

研究中的配对检验 p = 0.015。分数来自创作过程中的工具体验，不能作为成品美观度排名。研究在表现力这一维度未发现显著差异。

## [art.5　从品牌色到状态色](https://mephisto-ha.github.io/V-CSDN/#l-art.5)

He 与 McNutt · 2026　[Trade-offs in Data Color Palette Design Tools](https://arxiv.org/html/2608.19148v1)

表 1、实验任务与讨论

40 名自报具有设计身份的参与者各使用四种工具中的一种，边完成任务边说出判断。研究区分色觉差异、前景对比度、指定品牌色和自由配色等要求。

表格摘取自论文表 1 的两列。带可访问性要求的任务中工具差异更明显。这是探索性观察，工具功能也会变化。文字与背景的对比度合格，仍可能有两条相邻曲线难以区分。

## [art.6　构图与视线顺序](https://mephisto-ha.github.io/V-CSDN/#l-art.6)

Chakraborty 等 · 2024　[Predicting visual attention in graphic design documents](https://arxiv.org/html/2407.02439v1)

WebSaliency 数据采集、Gaze collection 与模型评估

研究记录 41 人自由观看 450 张网页图像的眼动。每张图展示 5 秒，顺序随机。研究将注意力落在什么区域和眼睛先后看了哪里拆开建模。

参与者年龄为 17 至 23 岁，观察的是网页截图。研究的自由观看条件不能直接代表熟悉系统的操作员，也不能把自动生成的显著图当成真人眼动记录。

## [art.7　中文界面的字体选择](https://mephisto-ha.github.io/V-CSDN/#l-art.7)

Kadner 等 · 2021　[AdaptiFont: Increasing Individuals’ Reading Speed with a Generative Font Model and Bayesian Optimization](https://arxiv.org/pdf/2104.10741)

PDF 第 8 页、实验结果与讨论

论文让 11 名德语母语参与者在自己的电脑上阅读。系统根据每个人的阅读速度调整字体参数。研究者观察到不同读者达到较快阅读速度时，所对应的字体并不相同。

德语连续文本与中文管理界面任务不同。不能拿这项研究为某款中文字体或某个统一字号背书。表格右侧是本课建议的验证方式。

## [art.8　广告预测分与交稿决策](https://mephisto-ha.github.io/V-CSDN/#l-art.8)

Ogawa 等 · CSCW 2025　[Understanding Collaboration between Professional Designers and Decision-making AI: A Case Study in the Workplace](https://arxiv.org/html/2509.24718v1)

图 1、§5.1.4 与 §5.2.1

这是一家广告设计公司内部的案例。团队访谈 12 名设计师和 3 名管理者，调查预测广告效果的打分工具如何进入交稿流程。设计师会同时考虑交付时间、评分门槛与自己的判断。

表格右列是编辑根据案例提出的问题。访谈反映组织内的取舍，不能拿预测分相减就当作广告转化率增幅。论文也没有给所有团队设定统一交稿阈值。

## [art.9　经营看板的设计交接](https://mephisto-ha.github.io/V-CSDN/#l-art.9)

Walny 等 · IEEE TVCG　[Data Changes Everything: Challenges and Opportunities in Data Visualization Design Handoff](https://arxiv.org/pdf/1908.00192)

图表设计交付中的六项挑战、Edge Cases

研究团队回顾五个跨学科可视化项目，总结出数据变化、边界值、技术约束、数据驱动交互、映射沟通和迭代中保持映射一致六类问题。界面稿里一个静态数字没有交代这些关系。

右列是对本地 shadcn/ui 范例的应用。研究团队没有评估这个范例。组件并列出现在同一入口文件，只能说明页面如何组合，无法证明它们读同一数据源。

## [art.10　参数造型与外壳交接](https://mephisto-ha.github.io/V-CSDN/#l-art.10)

Singh 等 · 2026　[CADEngBench: It Looks Like CAD, but Does It Work? Evaluating Parametric Design, Assembly Reasoning, and Physics Simulation](https://arxiv.org/html/2608.09296v1)

图 1、L0 与 L1、表中 CADEngBench-P 部分

作者把单零件参数化设计和装配关系分成两条评测线。单零件评测先检查程序与实体是否有效，再检查工程要求、参数修改等能力。下表是论文所列默认参数下的两个层次。

数字只适用于该论文的任务、输入与判据。这里使用 OpenSCAD 阅读一个实际外壳，论文的生成任务使用 CadQuery。不同工具间不能照搬通过率，L1 也不等同于实物装配验收。

## [art.11　视觉资产的局部审查](https://mephisto-ha.github.io/V-CSDN/#l-art.11)

An 等 · 2026　[Can Vision–Language Models Assess Graphic Design Aesthetics? A Benchmark, Evaluation, and Dataset Perspective](https://arxiv.org/html/2603.01083v1)

图 1、表 2、表 3

作者从 Crello 测试集中取 1200 份专业设计，用布局、字体、图形、色彩四类共十二项指标做评测。先判断有没有问题，再从候选区域里选择位置，最后单独测试精确定位。

这些数值来自同一行的不同指标，不是美观分。该研究还使用了受控改动，不能用准确率给一份新稿件估价。作者没有对下方微软图标进行评分。
