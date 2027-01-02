# CycloneDX 软件与硬件物料清单

CycloneDX · SBOM · 依赖身份

版本字符串相同的组件可能来自不同生态。先对照包名、来源和版本，再用清单里的引用标识追踪依赖关系。将无法确认来源的条目单列。

[相关原理](https://mephisto-ha.github.io/V-CSDN/#l-eng.7) · [关联课](https://mephisto-ha.github.io/V-CSDN/#l-sec.47)

同一个版本号能唯一标识一项依赖吗？

[打开课程](https://mephisto-ha.github.io/V-CSDN/#l-sec.46)

## 查阅顺序

- **软件包标识**　软件清单
- **包标识**　软件原件 · L17 — <code>"bom-ref": "pkg:npm/lhc-vdm-editor@0.0.1",</code>
- **组件名称**　软件原件 · L18 — <code>"name": "lhc-vdm-editor",</code>
- **版本**　软件原件 · L19 — <code>"version": "0.0.1",</code>
- **硬件清单**　硬件清单
- **运行环境**　运行环境清单

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- 软件清单 · [cycloneDX/bom-examples](https://github.com/cycloneDX/bom-examples/tree/7d9172d00c88c05a8f1ccb90589d111870fc9d86) 7d9172d00c · CC0 1.0
- 软件原件 · [SBOM/cern-lhc-vdm-editor-e564943/bom.json](https://github.com/cycloneDX/bom-examples/blob/7d9172d00c88c05a8f1ccb90589d111870fc9d86/SBOM/cern-lhc-vdm-editor-e564943/bom.json#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/76446c1179.json) · [cycloneDX/bom-examples](https://github.com/cycloneDX/bom-examples/tree/7d9172d00c88c05a8f1ccb90589d111870fc9d86) 7d9172d00c · CC0 1.0
- 硬件清单 · [cycloneDX/bom-examples](https://github.com/cycloneDX/bom-examples/tree/7d9172d00c88c05a8f1ccb90589d111870fc9d86) 7d9172d00c · CC0 1.0
- 硬件原件 · [HBOM/PCIe-SATA-adapter-board/bom.json](https://github.com/cycloneDX/bom-examples/blob/7d9172d00c88c05a8f1ccb90589d111870fc9d86/HBOM/PCIe-SATA-adapter-board/bom.json#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/aac8a66ea0.json) · [cycloneDX/bom-examples](https://github.com/cycloneDX/bom-examples/tree/7d9172d00c88c05a8f1ccb90589d111870fc9d86) 7d9172d00c · CC0 1.0
- 运行环境清单 · [cycloneDX/bom-examples](https://github.com/cycloneDX/bom-examples/tree/7d9172d00c88c05a8f1ccb90589d111870fc9d86) 7d9172d00c · CC0 1.0
- 运行环境原件 · [OBOM/Example-1-Decoupled/obom.json](https://github.com/cycloneDX/bom-examples/blob/7d9172d00c88c05a8f1ccb90589d111870fc9d86/OBOM/Example-1-Decoupled/obom.json#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/dfe6f5acfc.json) · [cycloneDX/bom-examples](https://github.com/cycloneDX/bom-examples/tree/7d9172d00c88c05a8f1ccb90589d111870fc9d86) 7d9172d00c · CC0 1.0
