# 安全服务采购与企业经营数据

软件供应链 · 运维 · 采购范围与验收

把采购范围拆到服务对象、持续时间、驻场要求和资质。个人可以交付的组件核对记录需单独列项，整包成交金额不能充当这一项的单价。

[相关原理](https://mephisto-ha.github.io/V-CSDN/#l-sec.4) · [关联课](https://mephisto-ha.github.io/V-CSDN/#l-sec.46)

运维采购预算与安全企业年报有哪些口径差异？

[打开课程](https://mephisto-ha.github.io/V-CSDN/#l-sec.48)

## 查阅顺序

- **公告**　采购范围
- **年报**　企业年报
- **项目维护**　安全维护 · 安全策略

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 采购范围
  - [广州大学 · 2026 网络安全保障服务招标](https://www.ccgp.gov.cn/cggg/dfgg/gkzb/202608/t20260817_27147964.htm) · 采购预算 · 2026.08 · 访问受限
  - [四川水利职业技术学院 · 运维与等保测评结果](https://www.ccgp.gov.cn/cggg/dfgg/zbgg/202508/t20250821_25205764.htm) · 中标公告 · 2025.08 · 访问受限
- 企业年报
  - [金山办公](https://static.cninfo.com.cn/finalpage/2026-03-26/1225032217.PDF#page=10) · 第 10 页
  - [安恒信息](https://static.cninfo.com.cn/finalpage/2026-03-26/1225031784.PDF#page=14) · 第 14 页
- 安全维护 · [_articles/zh-hans/security-best-practices-for-your-project.md](https://github.com/github/opensource.guide/blob/89d10cba4fac10de4713583183bda724f4ea2ce6/_articles/zh-hans/security-best-practices-for-your-project.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/e209a22117.json) · [github/opensource.guide](https://github.com/github/opensource.guide/tree/89d10cba4fac10de4713583183bda724f4ea2ce6) 89d10cba4f · CC BY 4.0

## 安全服务范围

一个采购总价里，哪些工作可以单独交付？

中国专利信息中心 2025—2026 年等保测评项目公布总成交金额 46.6 万元。该数额属于机构项目。个人不能由此推算日费率或声称具有相同资格。投标前从原采购文件核查范围、资质、分包限制和人员要求。

个人可准备自有仓库的软件物料清单与版本核对样本，面向授权维护项目明确交付边界。用 DSH 审批保留变更依据。一个 Agent 汇总资产，另一个核对版本与报告遗漏，最终由负责人签字。对比相同输入下的误报、漏项和人工复核时间。

### 交付核对

- 授权主体、版本与排除项
- 所需资质和能提供的背书
- SBOM、受影响版本及误报依据
- 复核工时 × 单价、复测次数与售后
- 整改负责人和验收证据

- [采购公告原页](https://www.ccgp.gov.cn/cggg/zygg/cjgg/202510/t20251029_25597108.htm)
- [CycloneDX 样例](https://github.com/CycloneDX/bom-examples)


## 一份运维需求的采购边界

### 采购事实

国家计算机网络与信息安全管理中心江苏分中心 2025 年地市网安平台运维服务项目公布的成交总额是 84.87 万元。这是机构级采购，未给出单人工日成本或团队利润。

### 如何判断能否参与

从需求公告或招标文件核对供应商条件、服务地点、值守时间、人员要求和验收条款。结果公示不能替代资格审查。个人可用自己维护的开源服务做版本清单和恢复记录，申请维护、合规或安全运营岗位。

### 服务样件

以已授权的部署目录为范围，用软件物料清单对照运行镜像。交付版本差异、维护人、修复依据、复核日期及未核实项。估价单独计算首次盘点与后续复查。

- [江苏分中心 · 地市网安平台运维成交公示](https://www.ccgp.gov.cn/cggg/zygg/cjgg/202509/t20250908_25311863.htm)
- [政府采购法 · 供应商资格](https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2023/art_47b5807c40c040368eb5f13b489d6c43.html)
- [GitHub · 参与开源项目](https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-open-source)
