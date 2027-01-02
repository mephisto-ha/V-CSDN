# ESP-IDF 外设工程与板级测试

ESP-IDF · Pico SDK · 采样与电压校准

写下芯片、通道、读数位宽和参考条件。逐项标注返回的是原始码值还是校准后的毫伏值。换板后用独立测量结果复核，避免照搬换算常数。

[相关原理](https://mephisto-ha.github.io/V-CSDN/#l-hw.14) · [关联课](https://mephisto-ha.github.io/V-CSDN/#l-hw.20)

如何验证板端程序的行为？

[打开课程](https://mephisto-ha.github.io/V-CSDN/#l-hw.32)

## 查阅顺序

- **EEPROM 写读**　读写实现 · L64 — <code>ESP_ERROR_CHECK(i2c_eeprom_write(eeprom_handle, block_addr, buf, LENGTH));</code>
- **串口测试方法**　pytest · 测试串行输出
- **独立示例输出**　板端输出 · L18 — <code>printf("Hello world!\n");</code>
- **对应断言**　测试文件 · L19 — <code>dut.expect('Hello world!')</code>

## 课内文件和对照材料

同一课可能引用不同项目。每项来源独立，不能据此推断它们属于同一套实现。

- I²C 说明 · [docs/zh_CN/api-reference/peripherals/i2c.rst](https://github.com/espressif/esp-idf/blob/4c2820d377d1375e787bcef612f0c32c1427d183/docs/zh_CN/api-reference/peripherals/i2c.rst) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/8f9d2f9f26.json) · [espressif/esp-idf](https://github.com/espressif/esp-idf/tree/4c2820d377d1375e787bcef612f0c32c1427d183) 4c2820d377 · Apache-2.0 · CC0
- EEPROM · [examples/peripherals/i2c/i2c_eeprom/README.md](https://github.com/espressif/esp-idf/blob/4c2820d377d1375e787bcef612f0c32c1427d183/examples/peripherals/i2c/i2c_eeprom/README.md) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/d9393a0685.json) · [espressif/esp-idf](https://github.com/espressif/esp-idf/tree/4c2820d377d1375e787bcef612f0c32c1427d183) 4c2820d377 · Apache-2.0 · CC0
- 读写实现 · [examples/peripherals/i2c/i2c_eeprom/main/i2c_eeprom_main.c](https://github.com/espressif/esp-idf/blob/4c2820d377d1375e787bcef612f0c32c1427d183/examples/peripherals/i2c/i2c_eeprom/main/i2c_eeprom_main.c#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/9c08f34ae4.json) · [espressif/esp-idf](https://github.com/espressif/esp-idf/tree/4c2820d377d1375e787bcef612f0c32c1427d183) 4c2820d377 · Apache-2.0 · CC0
- pytest · [docs/zh_CN/contribute/esp-idf-tests-with-pytest.rst](https://github.com/espressif/esp-idf/blob/4c2820d377d1375e787bcef612f0c32c1427d183/docs/zh_CN/contribute/esp-idf-tests-with-pytest.rst) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/1e1346b340.json) · [espressif/esp-idf](https://github.com/espressif/esp-idf/tree/4c2820d377d1375e787bcef612f0c32c1427d183) 4c2820d377 · Apache-2.0 · CC0
- 板端输出 · [examples/get-started/hello_world/main/hello_world_main.c](https://github.com/espressif/esp-idf/blob/4c2820d377d1375e787bcef612f0c32c1427d183/examples/get-started/hello_world/main/hello_world_main.c#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/fc78d36e8e.json) · [espressif/esp-idf](https://github.com/espressif/esp-idf/tree/4c2820d377d1375e787bcef612f0c32c1427d183) 4c2820d377 · Apache-2.0 · CC0
- 测试文件 · [examples/get-started/hello_world/pytest_hello_world.py](https://github.com/espressif/esp-idf/blob/4c2820d377d1375e787bcef612f0c32c1427d183/examples/get-started/hello_world/pytest_hello_world.py#L1) · [站内文件数据](https://mephisto-ha.github.io/V-CSDN/web/data/p/87855e2aba.json) · [espressif/esp-idf](https://github.com/espressif/esp-idf/tree/4c2820d377d1375e787bcef612f0c32c1427d183) 4c2820d377 · Apache-2.0 · CC0

## 跨平台采样

为什么移植了 ADC 读数，电压却不一致？

Pico 示例把 GPIO26 对应到 ADC 输入 0，换算用 3.3 ÷ 4096，参考电压是假设值。ESP-IDF 的单次采样示例把读原始码和校准后的毫伏值分开，校准句柄取决于目标芯片和初始化结果。直接复制换算常量会丢掉这些条件。

先在原文件核对通道、衰减和返回单位，再拿独立测量结果比较。这里收录官方示例文件，不含编译所需的完整 SDK，也没有真板测量结果。

### 交付核对

- 板卡、芯片和 SDK 版本
- 引脚、参考电压与衰减条件
- 原始码、换算值和仪表读数
- 误差范围与复测结果

- [Pico 官方示例](https://github.com/raspberrypi/pico-examples/blob/master/adc/hello_adc/hello_adc.c)
- [ESP-IDF 单次采样](https://github.com/espressif/esp-idf/blob/v5.5.1/examples/peripherals/adc/oneshot_read/main/oneshot_read_main.c)
