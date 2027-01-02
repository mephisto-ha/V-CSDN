# Rust

文件越来越大时如何复用数据且保留准确的出错位置？　网页版 https://mephisto-ha.github.io/V-CSDN/#learn-rust

## 1 可重建工作区

用 Cargo 固定可重复运行的输入和退出结果。

阶段作品　可重建工作区

验收方法　保留锁文件和最小运行命令。

- [安装](../ai/l/rust-b22c3e.md)　MIT / Apache-2.0
- [Hello, World!](../ai/l/rust-b6a1b8.md)　MIT / Apache-2.0
- [Hello, Cargo!](../ai/l/rust-ab8dea.md)　MIT / Apache-2.0
- [编写一个猜数字游戏](../ai/l/rust-72abe2.md)　MIT / Apache-2.0

## 2 逐行检查器

从单行解析出字段并保留行号。

阶段作品　逐行检查器

验收方法　给出首个无效字段与所在行号。

- [变量和可变性](../ai/l/rust-64202c.md)　MIT / Apache-2.0
- [数据类型](../ai/l/rust-81a911.md)　MIT / Apache-2.0
- [函数](../ai/l/rust-ed3969.md)　MIT / Apache-2.0
- [控制流](../ai/l/rust-994473.md)　MIT / Apache-2.0

## 3 借用版字段解析器

用借用的切片表示字段，找出需要取得所有权的地方。

阶段作品　借用版字段解析器

验收方法　说明返回值在哪个数据源释放后失效。

- [什么是所有权？](../ai/l/rust-e256ba.md)　MIT / Apache-2.0
- [引用与借用](../ai/l/rust-d3ac95.md)　MIT / Apache-2.0
- [Slice 类型](../ai/l/rust-9b9ec7.md)　MIT / Apache-2.0
- [结构体的定义和实例化](../ai/l/rust-a29a75.md)　MIT / Apache-2.0
- [结构体示例程序](../ai/l/rust-f6efe7.md)　MIT / Apache-2.0
- [枚举的定义](../ai/l/rust-7f175a.md)　MIT / Apache-2.0
- [Rust 模式匹配](../ai/l/rust-59309c.md)　MIT / Apache-2.0

## 4 可复用的错误类型

按失败原因返回不同错误并补回归用例。

阶段作品　可复用的错误类型

验收方法　让调用者区分文件缺失和内容错误。

- [使用 Vector 储存列表](../ai/l/rust-1ddf12.md)　MIT / Apache-2.0
- [使用 Hash Map 储存键值对](../ai/l/rust-5c2d76.md)　MIT / Apache-2.0
- [用 Result 处理可恢复的错误](../ai/l/rust-fe5885.md)　MIT / Apache-2.0
- [泛型数据类型](../ai/l/rust-60d0af.md)　MIT / Apache-2.0
- [Rust 特征约束](../ai/l/rust-03e409.md)　MIT / Apache-2.0
- [生命周期确保引用有效](../ai/l/rust-a952e5.md)　MIT / Apache-2.0
- [如何编写测试](../ai/l/rust-56d5d2.md)　MIT / Apache-2.0

## 5 并发校验工具

合并多文件结果，对照顺序版核实并发版的错误顺序。

阶段作品　并发校验工具

验收方法　对照串行版核对结果和输出顺序。

- [接受命令行参数](../ai/l/rust-c1de05.md)　MIT / Apache-2.0
- [读取文件](../ai/l/rust-a73df9.md)　MIT / Apache-2.0
- [重构改进模块性和错误处理](../ai/l/rust-a72c42.md)　MIT / Apache-2.0
- [使用线程同时运行代码](../ai/l/rust-018cdc.md)　MIT / Apache-2.0
- [线程间消息传递](../ai/l/rust-9ac00d.md)　MIT / Apache-2.0
