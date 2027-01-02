# 网络安全

维护方拿到报告后能否找到受影响的组件及责任人？　网页版 https://mephisto-ha.github.io/V-CSDN/#learn-sec

## 1 授权及资产清单

限定自有或已授权资产并确认只读范围。

阶段作品　授权及资产清单

验收方法　用自己的仓库列明可读范围和禁止操作。

- [搭建安全练习环境：法律边界、虚拟机、Kali、靶场](../ai/a/sec-lab.md)　站内整理，来源见文末
- [CIA 三要素及其他关键概念](../ai/l/s101-697eb2.md)　CC0 1.0
- [常见网络安全威胁](../ai/l/s101-f97ecb.md)　CC0 1.0
- [理解风险管理](../ai/l/s101-2c262b.md)　CC0 1.0

## 2 服务账户权限表

按服务账号整理目录归属与维护权限。

阶段作品　服务账户权限表

验收方法　按维护职责核对本机目录权限。

- [Linux 文件目录管理](../ai/l/linux-81e802.md)　CC BY-SA 4.0
- [Linux 用户管理](../ai/l/linux-eba475.md)　CC BY-SA 4.0
- [Linux 网络管理](../ai/l/linux-85b02d.md)　CC BY-SA 4.0
- [Bash 脚本入门](../ai/l/bash-10badc.md)　CC BY-SA 4.0

## 3 服务数据流图

将服务边界和日志来源对应到具体资产。

阶段作品　服务数据流图

验收方法　标出各边界负责人与日志保留位置。

- [网页访问中的网络协议](../ai/a/what-is-protocol.md)　站内整理，来源见文末
- [计算机网络考点：分层、子网、TCP、路由](../ai/a/exam-net.md)　站内整理，来源见文末
- [网络基础概念](../ai/l/s101-469859.md)　CC0 1.0
- [网络安全功能](../ai/l/s101-4d4e2b.md)　CC0 1.0
- [Iptables 应用](../ai/l/linux-318346.md)　CC BY-SA 4.0

## 4 账号撤权清单

为负责人、普通成员和离职成员核对访问范围。

阶段作品　账号撤权清单

验收方法　用测试账号检查注销后旧会话是否失效。

- [信息安全考点：密码学、认证与常见攻防](../ai/a/exam-security.md)　站内整理，来源见文末
- [IAM关键概念](../ai/l/s101-32e1ac.md)　CC0 1.0
- [IAM 零信任架构](../ai/l/s101-5e30a2.md)　CC0 1.0
- [IAM 功能](../ai/l/s101-301022.md)　CC0 1.0
- [A02:2021 – 加密机制失效](../ai/l/owasp-7d5280.md)　CC BY-SA 4.0
- [A07:2021 – 认证及验证机制失效](../ai/l/owasp-d8350c.md)　CC BY-SA 4.0

## 5 依赖处置记录

用已发布公告核对已安装版本，保留不适用的理由。

阶段作品　依赖处置记录

验收方法　依据官方公告核对组件实际版本与修复发行版。

- [OWASP Top 10 2021 介绍](../ai/l/owasp-d680e8.md)　CC BY-SA 4.0
- [A01:2021 – 权限控制失效](../ai/l/owasp-31e982.md)　CC BY-SA 4.0
- [A03:2021 – 注入式攻击](../ai/l/owasp-d2e9cb.md)　CC BY-SA 4.0
- [A04:2021 – 不安全设计](../ai/l/owasp-e449ba.md)　CC BY-SA 4.0
- [A05:2021 – 安全设定缺陷](../ai/l/owasp-9dce63.md)　CC BY-SA 4.0
- [A06:2021 – 易受攻击和已淘汰的组件(Vulnerable and Outdated Components)](../ai/l/owasp-359bc3.md)　CC BY-SA 4.0
- [A08:2021 – Software and Data Integrity Failures](../ai/l/owasp-697294.md)　CC BY-SA 4.0
- [A09:2021 – Security Logging and Monitoring Failures](../ai/l/owasp-fdd45e.md)　CC BY-SA 4.0
- [A10:2021 – Server-Side Request Forgery (SSRF)](../ai/l/owasp-15575c.md)　CC BY-SA 4.0
- [Web 安全基础：六类漏洞的原理和防法](../ai/a/web-security.md)　站内整理，来源见文末

## 6 应用权限验收表

应用分支检查权限回归与变更记录。

阶段作品　应用权限验收表

验收方法　核对普通成员与所有者可读资料的区别。

- [应用安全关键概念](../ai/l/s101-a56f21.md)　CC0 1.0
- [应用安全中的评审与工具选型](../ai/l/s101-f8264f.md)　CC0 1.0
- [AI 生成代码的审查要点](../ai/a/review-ai-code.md)　站内整理，来源见文末

## 7 告警复核记录

运营分支把同一条告警对应到资产和处置人。

阶段作品　告警复核记录

验收方法　对脱敏样本记录重复告警及误报依据。

- [安全运营关键概念](../ai/l/s101-9a3f9e.md)　CC0 1.0
- [SecOps 零信任架构](../ai/l/s101-c2c2dd.md)　CC0 1.0
- [SecOps 能力](../ai/l/s101-192f80.md)　CC0 1.0

## 8 备份与恢复报告

云服务分支补充共享责任和备份恢复范围。

阶段作品　备份与恢复报告

验收方法　在隔离目录验证恢复文件与原件一致。

- [零信任](../ai/l/s101-a2b101.md)　CC0 1.0
- [共享责任模型](../ai/l/s101-0dd1b1.md)　CC0 1.0
- [基础设施安全关键概念](../ai/l/s101-3d6bcc.md)　CC0 1.0
- [基础设施安全能力](../ai/l/s101-682ef4.md)　CC0 1.0
- [数据安全关键概念](../ai/l/s101-f30186.md)　CC0 1.0

## 9 知识库权限回归集

智能体分支核对工具授权、撤销和审批记录。

阶段作品　知识库权限回归集

验收方法　验证被撤权文档没有进入回答和引用。

- [AI 安全关键概念](../ai/l/s101-10d946.md)　CC0 1.0
- [AI 安全能力](../ai/l/s101-6cc890.md)　CC0 1.0
- [负责任的人工智能](../ai/l/s101-feb577.md)　CC0 1.0
- [智能体读取外部资料时的权限边界](../ai/a/agent-security.md)　站内整理，来源见文末

## 10 软件物料清单交付包

汇总软件物料、版本依据和复核记录，按约定范围交付。

阶段作品　软件物料清单交付包

验收方法　提交组件版本、上游出处、整改人和复查结果。

- [DeepSeek Harness 的用户审批](projects/sec.45.md)　项目原件与源码位置
- [CycloneDX 软件与硬件物料清单](projects/sec.46.md)　项目原件与源码位置
- [微服务资产与运行环境清单](projects/sec.47.md)　项目原件与源码位置
- [安全服务采购与企业经营数据](projects/sec.48.md)　项目原件与源码位置
