# Java

多份渠道流水同时到达时如何避免重复核销？　网页版 https://mephisto-ha.github.io/V-CSDN/#learn-java

## 1 可执行应用包

用 Maven 构建可在新目录执行的最小入口。

阶段作品　可执行应用包

验收方法　在空目录用文档命令启动。

- [安装 JDK：从下载到跑通第一个 Java 程序](../ai/a/java-setup.md)　站内整理，来源见文末
- [Intellij IDEA 快速入门](../ai/l/jt-26399c.md)　CC BY-SA 4.0
- [Vscode 快速入门](../ai/l/jt-4d6225.md)　CC BY-SA 4.0
- [Maven 快速入门](../ai/l/jt-9f8089.md)　CC BY-SA 4.0

## 2 订单金额模块

定义以分为单位的金额、负值与冲正规则。

阶段作品　订单金额模块

验收方法　验证折扣取整和退货计算顺序。

- [Java 基础语法特性](../ai/l/jc-3bf8cf.md)　CC BY-SA 4.0
- [深入理解 Java 基本数据类型](../ai/l/jc-13b06f.md)　CC BY-SA 4.0
- [Java 控制语句](../ai/l/jc-1e279d.md)　CC BY-SA 4.0
- [深入理解 Java 数组](../ai/l/jc-f14086.md)　CC BY-SA 4.0
- [深入理解 Java 方法](../ai/l/jc-e4c2cf.md)　CC BY-SA 4.0
- [深入理解 Java String 类型](../ai/l/jc-4a1759.md)　CC BY-SA 4.0

## 3 可替换的计费策略

把渠道差异封装到独立实现，保留统一核对入口。

阶段作品　可替换的计费策略

验收方法　增加一种计费规则且保留旧用例。

- [Java 面向对象](../ai/l/jc-744fd2.md)　CC BY-SA 4.0
- [深入理解 Java 异常](../ai/l/jc-42836e.md)　CC BY-SA 4.0
- [深入理解 Java 枚举](../ai/l/jc-0ad779.md)　CC BY-SA 4.0
- [深入理解 Java 泛型](../ai/l/jc-6ef183.md)　CC BY-SA 4.0
- [深入理解 Java 反射和动态代理](../ai/l/jc-e32fc7.md)　CC BY-SA 4.0
- [深入理解 Java 注解](../ai/l/jc-2ea8ff.md)　CC BY-SA 4.0

## 4 流水导入器

按业务键整理文件记录，隔离重复行和解析失败。

阶段作品　流水导入器

验收方法　核对重复记录、中文编码与写入失败。

- [Java 容器简介](../ai/l/jc-13fb4d.md)　CC BY-SA 4.0
- [Java 容器之 List](../ai/l/jc-ef8797.md)　CC BY-SA 4.0
- [Java 容器之 Map](../ai/l/jc-3640d6.md)　CC BY-SA 4.0
- [Java 容器之 Stream](../ai/l/jc-53710f.md)　CC BY-SA 4.0
- [Java IO 之简介](../ai/l/jc-84ff80.md)　CC BY-SA 4.0

## 5 并发订单处理器

并发提交相同流水，检查共享状态、线程退出和核销总数。

阶段作品　并发订单处理器

验收方法　重复提交同一编号并检查最终记录数和线程状态。

- [Java 并发简介](../ai/l/jc-3887db.md)　CC BY-SA 4.0
- [Java 并发之线程](../ai/l/jc-320376.md)　CC BY-SA 4.0
- [Java 并发之线程池](../ai/l/jc-a200ce.md)　CC BY-SA 4.0
- [Java 虚拟机之内存区域](../ai/l/jc-12e5f9.md)　CC BY-SA 4.0
- [Java 虚拟机之垃圾收集](../ai/l/jc-8b1091.md)　CC BY-SA 4.0
