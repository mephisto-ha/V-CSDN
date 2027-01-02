# Linux 与命令行

服务换到另一台主机后，怎样确认它能启动也能恢复？　网页版 https://mephisto-ha.github.io/V-CSDN/#learn-linux

## 1 环境迁移清单

记录账号、系统版本、依赖和默认目录。

阶段作品　环境迁移清单

验收方法　在新用户目录验证路径与默认权限。

- [在 Windows 上使用 Linux（WSL）](../ai/l/oiw-e5f42b.md)　CC BY-SA 4.0
- [Bash 简介](../ai/l/bash-18d58d.md)　CC BY-SA 4.0
- [查看 Linux 命令帮助信息](../ai/l/linux-900e9d.md)　CC BY-SA 4.0

## 2 磁盘使用报告

分开程序目录、写入目录与备份目录的权限。

阶段作品　磁盘使用报告

验收方法　用含空格文件名的目录复算总量。

- [Bash 的基本语法](../ai/l/bash-d6e81a.md)　CC BY-SA 4.0
- [Linux 文件目录管理](../ai/l/linux-81e802.md)　CC BY-SA 4.0
- [Linux 文件内容查看编辑](../ai/l/linux-fcf44e.md)　CC BY-SA 4.0
- [Linux 文件压缩和解压](../ai/l/linux-71047f.md)　CC BY-SA 4.0
- [Linux 用户管理](../ai/l/linux-eba475.md)　CC BY-SA 4.0
- [Linux 软件管理](../ai/l/linux-713bca.md)　CC BY-SA 4.0

## 3 服务依赖图

从进程和日志追到服务端口，保留一次健康检查结果。

阶段作品　服务依赖图

验收方法　将本机服务进程、监听地址和日志一一对应。

- [Linux 系统管理](../ai/l/linux-5e3868.md)　CC BY-SA 4.0
- [Linux 硬件管理](../ai/l/linux-0bdf87.md)　CC BY-SA 4.0
- [Linux 网络管理](../ai/l/linux-85b02d.md)　CC BY-SA 4.0
- [top](../ai/l/linux-c236b8.md)　CC BY-SA 4.0
- [grep](../ai/l/linux-ca66ff.md)　CC BY-SA 4.0

## 4 定时备份脚本

把健康检查与备份写成有明确失败退出码的脚本。

阶段作品　定时备份脚本

验收方法　从一份备份还原到临时目录并比较内容。

- [Bash 脚本入门](../ai/l/bash-10badc.md)　CC BY-SA 4.0
- [Bash 变量](../ai/l/bash-dc39c4.md)　CC BY-SA 4.0
- [字符串操作](../ai/l/bash-7149da.md)　CC BY-SA 4.0
- [条件判断](../ai/l/bash-609ae3.md)　CC BY-SA 4.0
- [循环](../ai/l/bash-3a4d5c.md)　CC BY-SA 4.0
- [Bash 函数](../ai/l/bash-98561f.md)　CC BY-SA 4.0
- [脚本除错](../ai/l/bash-3b1319.md)　CC BY-SA 4.0
- [set 命令，shopt 命令](../ai/l/bash-6d1bf1.md)　CC BY-SA 4.0

## 5 服务恢复手册

用服务管理和定时任务接管脚本，在新目录验证恢复。

阶段作品　服务恢复手册

验收方法　从停止服务开始计时并验证恢复后的业务请求。

- [Systemd 应用](../ai/l/linux-af2e13.md)　CC BY-SA 4.0
- [定时任务 - crontab](../ai/l/linux-eb32f4.md)　CC BY-SA 4.0
- [防火墙 - Firewalld](../ai/l/linux-7e48cd.md)　CC BY-SA 4.0
- [Iptables 应用](../ai/l/linux-318346.md)　CC BY-SA 4.0
- [Linux 典型运维应用](../ai/l/linux-2ab41f.md)　CC BY-SA 4.0
- [Docker 部署与回滚](../ai/a/docker-deploy.md)　站内整理，来源见文末
