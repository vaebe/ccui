# 3.0 入口、场景与内置图标对照

运行 `node packages/e2e/scripts/check-coverage.mjs --report` 可逐项查看旧版与当前版的源码场景数、最低要求和 Playwright 登记数。新增入口的旧值为 `-`。计数随当前工作树生成，包括已实现的 AI 入口。登记数不代表浏览器通过数。

[旧清单](baseline/entries.tsv)的 103 个导出均保留，名称对应[迁移矩阵](ccui-3-matrix.md)。其中 101 个为组件，另两个为 CcMessage 与 CcNotification。CcCheckBoxGroup 随插件全局安装，不计入按名导出。34 项单独门槛继续生效。检查器按[旧版 432 个场景](baseline/scenarios.tsv)逐条匹配展开后的标题和组件标签，防止新增测试抵消旧场景。若行为不变但必须改名，需在检查器中明确记录新旧标题对应关系，保留原基线。

## 原创图标

按 [plan.mjs](../../packages/icons/scripts/plan.mjs) 与 SVG 生成结果核对。07 操作与导航 70/70，08 对话与文件 70/70，09 编辑、媒体与反馈 60/60，共 200 个独立语义，差异 0。含首批 12 个根目录源图。另有 bookmark、star、thumbs-up 三个实心变体，共 203 个生成模块。

以下以 15b35f4a 的基础组件默认值为准。旧列省略 `mdi:` 前缀，新列为 `@vaebe/ccui-icons/icons/` 下的模块名，同名表示语义名未变。CcIcon 仅解析内置名称，原有 mdi: 名称请按下表改用内置名称。其他组件的旧图标参数保持兼容。

| 使用位置                     | 旧图标                                   | 当前图标                                         |
| ---------------------------- | ---------------------------------------- | ------------------------------------------------ |
| AutoComplete、ColorPicker    | close-circle                             | 同名                                             |
| Cascader                     | chevron-down、chevron-right、close       | 同名                                             |
| DatePicker、RangePicker      | calendar-outline、close-circle           | calendar、close-circle                           |
| FloatButton                  | arrow-up                                 | 同名                                             |
| Form                         | alert-circle、check-circle、close-circle | 同名                                             |
| InputSearch                  | magnify、close-circle                    | search、close-circle                             |
| Message、Modal、Notification | check-circle、close-circle               | 同名，Message 与 Notification 复用 feedbackIcons |
| Select                       | chevron-down、close、close-circle        | 同名                                             |
| Steps                        | check、close                             | 同名                                             |
| TimePicker、TimeRangePicker  | clock-outline、close-circle              | clock、close-circle                              |
| Transfer                     | chevron-left、chevron-right              | 同名                                             |
| Tree                         | menu-right                               | chevron-right                                    |
| TreeSelect                   | chevron-down、close                      | 同名                                             |
| Typography                   | check、content-copy                      | check、copy                                      |
| Upload                       | alert-circle、check-circle、loading      | warning、check-circle、loading                   |

旧 Button 类型说明中的 magnify，以及 Cascader、TreeSelect 样式注释中的 menu-down 未作为默认值执行。
