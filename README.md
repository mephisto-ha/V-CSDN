# V-CSDN 8.1

[打开网站](https://mephisto-ha.github.io/V-CSDN/) · [课程目录](https://mephisto-ha.github.io/V-CSDN/#learn) · [源码阅读指南](CODEMAP.md) · [使用说明](USAGE.md)

中文技术课程、工程源码和作品阅读。本站支持离线使用，学习记录保存在当前浏览器。下载仓库后可直接打开根目录的 index.html。外部原站、视频和更新内容需要联网。

## 几个入口

- [Micropad](https://mephisto-ha.github.io/V-CSDN/#l-hw.28)　从旋转编码器的电路图定位到固件引脚和读数。
- [litemall](https://mephisto-ha.github.io/V-CSDN/#l-eng.18)　对照退款说明、接口、库存 SQL 与测试。
- [企业知识库](https://mephisto-ha.github.io/V-CSDN/#l-aiapp.16)　把采购范围与开源实现对照。两者来自独立项目。
- [馆藏作品](https://mephisto-ha.github.io/V-CSDN/#l-art.9)　对照作品的构图与明度。
- [仿真台](https://mephisto-ha.github.io/V-CSDN/#sim)　浏览器内的 AVR 固件与电路实验。

## 参与开发

从 [CODEMAP.md](CODEMAP.md) 进入。这里有完整源码和 14 个范例。首页的离线资源内嵌在已提交的 index.html 中，构建时会保留。请保留该文件并修改 source 下的源码。

安装 Node.js 后运行以下命令。

```sh
cd source
npm install
npm run build
```

更新根目录 index.html 后可直接本地打开。GitHub Pages 从 main 分支根目录发布，推送界面或课程变更时请同时提交重新构建的页面。

## 许可

本项目自行开发的程序代码按 [MIT](LICENSE) 开源。第三方代码、课程、译文、图片、数据集、模型资料、开源工程节选及内嵌依赖保留各自的署名和原许可。MIT 不重新授予这些材料的权利。引用或再发布前请按文件核对 [依赖许可](LICENSES.txt)、[课内项目](COURSES-8.md)、[课程出处](docs/credits.md) 和 [资料索引](SOURCES.md)。工程资料包按课内需要选取，可能不包含完整依赖。原始资料、编辑注释与计算结果的范围详见站内各课。
