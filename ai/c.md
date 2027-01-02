# C 语言

断电留下半行记录时，解析器能保住之前读到的数据吗？　网页版 https://mephisto-ha.github.io/V-CSDN/#learn-c

## 1 可移植构建脚本

用一份串口日志固定输入格式和编译命令。

阶段作品　可移植构建脚本

验收方法　在另一文件夹编译并运行，检查含空格的路径。

- [安装编译器](../ai/l/oiw-6a9e4d.md)　CC BY-SA 4.0
- [在 Windows 上使用 Linux（WSL）](../ai/l/oiw-e5f42b.md)　CC BY-SA 4.0
- [VS Code 安装与配置](../ai/l/oiw-4bfd03.md)　CC BY-SA 4.0
- [命令行入门](../ai/l/oiw-3c65bd.md)　CC BY-SA 4.0
- [C 语言简介](../ai/l/c-18d58d.md)　CC BY-SA 4.0

## 2 文本计数器

按严重程度计数，手工标出一条坏记录。

阶段作品　文本计数器

验收方法　让空文件和末行无换行的文件分别通过测试。

- [C 语言基本语法](../ai/l/c-73ac20.md)　CC BY-SA 4.0
- [变量](../ai/l/c-dc39c4.md)　CC BY-SA 4.0
- [运算符](../ai/l/c-9d1fe5.md)　CC BY-SA 4.0
- [流程控制](../ai/l/c-12d0be.md)　CC BY-SA 4.0
- [数据类型](../ai/l/c-6f79d8.md)　CC BY-SA 4.0
- [函数](../ai/l/c-98561f.md)　CC BY-SA 4.0
- [数组](../ai/l/c-e62127.md)　CC BY-SA 4.0
- [字符串](../ai/l/c-7149da.md)　CC BY-SA 4.0

## 3 读行缓冲区

把上一阶段固定长度的行替换为可扩展缓冲区，画出谁负责释放内存。

阶段作品　读行缓冲区

验收方法　提交超长行的处理结果和内存检查记录。

- [指针](../ai/l/c-ed980a.md)　CC BY-SA 4.0
- [C 语言的内存管理](../ai/l/c-fdd106.md)　CC BY-SA 4.0
- [struct 结构](../ai/l/c-ab5194.md)　CC BY-SA 4.0
- [typedef 命令](../ai/l/c-8715c8.md)　CC BY-SA 4.0
- [Union 结构](../ai/l/c-891973.md)　CC BY-SA 4.0
- [Enum 类型](../ai/l/c-1c9871.md)　CC BY-SA 4.0

## 4 多文件解析库

把读取、解析和输出拆到不同文件，约定部分失败时的退出码。

阶段作品　多文件解析库

验收方法　用独立程序只包含公开头文件完成调用。

- [预处理器（Preprocessor）](../ai/l/c-872e05.md)　CC BY-SA 4.0
- [I/O 函数](../ai/l/c-80375a.md)　CC BY-SA 4.0
- [文件操作](../ai/l/c-8fff13.md)　CC BY-SA 4.0
- [变量说明符](../ai/l/c-1ea857.md)　CC BY-SA 4.0
- [多文件项目](../ai/l/c-3cd8e0.md)　CC BY-SA 4.0
- [命令行环境](../ai/l/c-9bd77a.md)　CC BY-SA 4.0
- [编译、调试与检查器](../ai/l/oiw-5d459d.md)　CC BY-SA 4.0

## 5 日志汇总工具

用板卡输出和断电截断样本重跑同一工具，核对逐行结果。

阶段作品　日志汇总工具

验收方法　用自己的一份脱敏日志复核总行数与错误码。

- [C 语言数据结构库](../ai/a/c-datastruct.md)　站内示例源码，外部出处未列
- [STM32 裸机串口](../ai/a/stm32-bare.md)　站内示例源码，外部出处未列
- [数据结构考点：复杂度、树、图、查找、排序](../ai/a/exam-ds.md)　站内整理，来源见文末
