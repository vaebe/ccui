# CCUI 3.0 开发任务索引

对应 [Issue #24](https://github.com/vaebe/ccui/issues/24) 的 [32 项交付](./ccui-3.md)。以下 43 项用于分配开发，沿用[原进度表](./ccui-3-progress.md)，无需再维护一套状态。编号为本地任务号，点击标题可打开对应 GitHub 子 Issue。依赖列沿用本地编号。直接依赖全部完成即可开工，阶段用于安排优先级。01、02、06 可并行，02 和 06 的起步工作保持旧版运行环境不变。

## 执行约定

- 第一阶段将 03–05 合在同一预览页，集中展示一次，风格由用户判断。沿用已确定的设计参数，不自行反复调整观感，不设逐组件截图、比图打分或多轮视觉审核。后续仅针对可复现的遮挡、裁切、溢出、焦点不可见和主题继承异常等问题定位复测。
- 每项功能随附可运行示例、必要的 API 说明及受影响的用例。优先复用现有报告。功能、键盘、状态和主题切换照常验证，集中在 42 做全量回归。
- 10 先提供临时兼容。11–16、18–28 按下表归属同步迁移组件内部调用、测试、示例和文档。跨组件调用由调用方负责。17 负责独立消费示例。29 在实际调用清零后移除旧名，保留迁移指南中的旧写法。新功能从一开始只使用新名称。
- 下表组件省略 Cc 前缀。每个入口有一个实现负责人。后续集成项复用已有成果，覆盖差异对照[入口清单](./ccui-3-matrix.md)。

## 1 · 基线和交互原型

| 编号 | 任务                                                          | 直接依赖 | 对应交付 | 可演示或复核的结果                                                                                     |
| ---- | ------------------------------------------------------------- | -------- | -------- | ------------------------------------------------------------------------------------------------------ |
| 01   | [旧版基线 #25](https://github.com/vaebe/ccui/issues/25)       | 无       | 1.1      | 固定旧版源码和环境，保存入口、命令式调用、原场景与门槛、测试结果、体积和主题切换数据。截图仅留代表样本 |
| 02   | [双主题设计参数 #26](https://github.com/vaebe/ccui/issues/26) | 无       | 1.2、1.3 | 独立样例可切换石墨和陶土的明暗模式，展示语义色、排版、五档尺寸与圆角                                   |
| 03   | [基础交互预览 #27](https://github.com/vaebe/ccui/issues/27)   | 02       | 1.4      | 同页操作按钮、输入、选择、复选、菜单与弹窗，切换配色保留内容                                           |
| 04   | [局部主题与动效 #28](https://github.com/vaebe/ccui/issues/28) | 03       | 1.4、1.5 | 正反嵌套中打开浮层并切换主题，外层不变，全局或系统关闭动效后反馈仍可读                                 |
| 05   | [助手交互预览 #29](https://github.com/vaebe/ccui/issues/29)   | 03       | 1.6      | 模拟输入、长文、公开摘要、工具授权和 Markdown，走通拒绝、成功、失败及停止                              |

## 2 · 自研图标

| 编号 | 任务                                                            | 直接依赖 | 对应交付      | 可演示或复核的结果                                                                    |
| ---- | --------------------------------------------------------------- | -------- | ------------- | ------------------------------------------------------------------------------------- |
| 06   | [图标从源图到导入 #30](https://github.com/vaebe/ccui/issues/30) | 无       | 2.1、2.2、2.3 | 确定约 200 个独立语义，生成并导入首批 SVG，先提供按钮所需图形，支持调整描边和填充图形 |
| 07   | [操作与导航 #31](https://github.com/vaebe/ccui/issues/31)       | 06       | 2.2、2.3      | 约 70 个图形可独立使用，包含选中变体与旧图标映射                                      |
| 08   | [AI、对话与文件 #32](https://github.com/vaebe/ccui/issues/32)   | 06       | 2.2、2.3      | 约 70 个图形可用于工具调用、附件与会话                                                |
| 09   | [编辑、媒体与系统 #33](https://github.com/vaebe/ccui/issues/33) | 06       | 2.2、2.3      | 约 60 个图形可用于编辑、设置与反馈。三批均按语义去重，06 样例计入所属批次             |

## 3 · 迁移准备与公共能力

| 编号 | 任务                                                              | 直接依赖   | 对应交付 | 可演示或复核的结果                                                                                               |
| ---- | ----------------------------------------------------------------- | ---------- | -------- | ---------------------------------------------------------------------------------------------------------------- |
| 10   | [扩展命名与自动导入 #34](https://github.com/vaebe/ccui/issues/34) | 01         | 3.1      | 生成器、脚手架、文档生成器、类型和解析器支持新名称。临时别名共用同一覆盖身份和原门槛，验证双入口可用且不重复计数 |
| 11   | [ConfigProvider #35](https://github.com/vaebe/ccui/issues/35)     | 02、10     | 3.4、3.5 | 全局、局部、自定义主题及跟随系统可用，四语切换保留外部内容                                                       |
| 12   | [按钮和图标定制 #36](https://github.com/vaebe/ccui/issues/36)     | 06、11     | 3.2、3.3 | Button、ButtonGroup、Button3d、Icon 支持适用的插槽、class、ui、变量、外部图标，普通和无样式模式可共存            |
| 13   | [文本及数字输入 #37](https://github.com/vaebe/ccui/issues/37)     | 12         | 3.2、4.1 | Input、Textarea、InputNumber、InputSearch、InputOtp 可输入、清空并响应外部值                                     |
| 14   | [选项切换 #38](https://github.com/vaebe/ccui/issues/38)           | 12         | 3.2、4.1 | CheckBox、CheckableTag、CheckableTagGroup、Radio、RadioGroup、Switch、Segmented 支持选择、禁用与键盘交互         |
| 15   | [浮层触发与定位 #39](https://github.com/vaebe/ccui/issues/39)     | 04、12     | 3.4      | Tooltip、Popover、Dropdown、Popconfirm 跟随局部主题，关闭清理挂载和监听                                          |
| 16   | [弹窗与抽屉 #40](https://github.com/vaebe/ccui/issues/40)         | 15         | 3.4、4.2 | Modal、Drawer 的默认挂载、命令式调用、关闭与焦点恢复正常                                                         |
| 17   | [基础包实际消费 #41](https://github.com/vaebe/ccui/issues/41)     | 13、14、16 | 3.6      | 迁移消费示例，在干净项目验证打包后全量、按名、子路径和自动导入的类型、样式与交互                                 |

## 4 · 既有组件迁移

| 编号 | 任务                                                            | 直接依赖  | 对应交付 | 可演示或复核的结果                                                                                                                                                   |
| ---- | --------------------------------------------------------------- | --------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 18   | [排版与布局 #42](https://github.com/vaebe/ccui/issues/42)       | 12        | 4.1、4.2 | Flex、Col、Row、Space、SpaceCompact、Layout、Content、Header、Footer、Sider、Divider、Typography、Text、Title、Paragraph、Link、Splitter、Panel 可组合排版、调整分栏 |
| 19   | [导航与滚动 #43](https://github.com/vaebe/ccui/issues/43)       | 12        | 4.1、4.2 | Menu、Tabs、Tab、Breadcrumb、BreadcrumbItem、Steps、Anchor、Affix、BackTop、FloatButton 可切换、定位与回到顶部                                                       |
| 20   | [表单联动 #44](https://github.com/vaebe/ccui/issues/44)         | 13、14    | 4.1、4.2 | Form、FormItem、FormList、FormProvider 支持动态增删、校验、重置和联动                                                                                                |
| 21   | [高级选择 #45](https://github.com/vaebe/ccui/issues/45)         | 13、15    | 4.1、4.2 | Select、AutoComplete、Mentions、Cascader 支持搜索、选择与取消                                                                                                        |
| 22   | [日期与时间 #46](https://github.com/vaebe/ccui/issues/46)       | 13、15    | 4.1、4.2 | Calendar、DatePicker、RangePicker、TimePicker、TimeRangePicker 正确处理范围、清空、禁用和语言                                                                        |
| 23   | [表格与分页 #47](https://github.com/vaebe/ccui/issues/47)       | 12        | 4.1、4.2 | Table、TableColumn、TableColumnGroup、TableSummary、Pagination 保留复杂列、汇总及分页交互                                                                            |
| 24   | [树与数据转移 #48](https://github.com/vaebe/ccui/issues/48)     | 14、15    | 4.1、4.2 | Tree、TreeSelect、Transfer 可展开、筛选、选择和移出                                                                                                                  |
| 25   | [结构化信息 #49](https://github.com/vaebe/ccui/issues/49)       | 12        | 4.1、4.2 | Card、CardMeta、Badge、BadgeRibbon、Tag、Descriptions、DescriptionsItem、Timeline、TimelineItem、Collapse、CollapseItem 支持信息分组与展开                           |
| 26   | [反馈与状态 #50](https://github.com/vaebe/ccui/issues/50)       | 12        | 4.1、4.2 | Message、Notification、Alert、Progress、Spin、Skeleton、SkeletonNode、Empty、Result 保留状态切换和命令式反馈                                                         |
| 27   | [文件与媒体 #51](https://github.com/vaebe/ccui/issues/51)       | 08、16    | 4.1、4.2 | Upload、Image、ImagePreview、Avatar 支持预览、移除和错误回退                                                                                                         |
| 28   | [数值、颜色与展示 #52](https://github.com/vaebe/ccui/issues/52) | 09、12    | 4.1、4.2 | Slider、Rate、ColorPicker、Carousel、Masonry、Watermark、BorderBeam 保留原有交互。Slider 与数字输入、提示层的最终联动由 29 覆盖                                      |
| 29   | [移除临时旧名 #53](https://github.com/vaebe/ccui/issues/53)     | 07、17–28 | 2.3、4.3 | 核对 07–09 三批图标与旧入口映射，清除运行代码、示例和生成物中的旧调用后移除兼容别名。保留原场景和门槛，验证新名称仍可用                                              |

08 已经由 27、09 已经由 28 阻塞 29，无需额外建立重复关系。

## 5 · AI 专属组件

| 编号 | 任务                                                            | 直接依赖   | 对应交付 | 可演示或复核的结果                                                                                                                                            |
| ---- | --------------------------------------------------------------- | ---------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 30   | [AI 包与首条消息 #54](https://github.com/vaebe/ccui/issues/54)  | 12         | 5.1、5.2 | Bubble 通过正式包显示消息。接通类型、样式、自动导入、根测试、CI、双包覆盖和发布预演，更新发布说明。仅接入时用隔离数据验证漏登、门槛回退和 AI 单测失败能被发现 |
| 31   | [会话与长消息列表 #55](https://github.com/vaebe/ccui/issues/55) | 30         | 5.2、5.3 | BubbleList、Conversations、Welcome、Prompts、MessageActions 支持选择会话、追加消息和操作指定回复，记录长对话追加基线                                          |
| 32   | [输入与附件 #56](https://github.com/vaebe/ccui/issues/56)       | 13、15、30 | 5.2      | Sender、Attachments、Suggestion 支持多行、提及、指令、附件、组合输入、发送和停止                                                                              |
| 33   | [Markdown 与扩展 #57](https://github.com/vaebe/ccui/issues/57)  | 30         | 5.3      | Markdown、CodeBlock、Mermaid、Math 通过现有库展示分段内容、复制、回退，记录按需扩展体积                                                                       |
| 34   | [来源与成果 #58](https://github.com/vaebe/ccui/issues/58)       | 30         | 5.3      | Citation、Sources、LinkPreview、FileCard、Artifact 能关联来源并展示应用提供的内容                                                                             |
| 35   | [工具调用与授权 #59](https://github.com/vaebe/ccui/issues/59)   | 30         | 5.4      | Thinking、ToolCall、ToolResult、Approval 支持摘要、授权、拒绝和结果展示，等待期间避免重复决定                                                                 |
| 36   | [计划与执行记录 #60](https://github.com/vaebe/ccui/issues/60)   | 30         | 5.4      | TaskPlan、TaskProgress、Terminal、CodeDiff、ExecutionTimeline 按调用标识展示进度、输出与变更                                                                  |
| 37   | [模型与语音状态 #61](https://github.com/vaebe/ccui/issues/61)   | 30         | 5.5      | ModelSelector、TokenUsage、ContextUsage、VoiceInput、AudioWaveform 展示模型、用量与语音反馈                                                                   |
| 38   | [上下文与分支 #62](https://github.com/vaebe/ccui/issues/62)     | 30         | 5.5      | MemoryCard、SkillCard、AgentCard、BranchSelector 展示可选能力并切换消息分支                                                                                   |

## 6 · 文档和完整示例

| 编号 | 任务                                                            | 直接依赖       | 对应交付 | 可演示或复核的结果                                                                                                                                                |
| ---- | --------------------------------------------------------------- | -------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 39A  | [文档站与导航框架 #63](https://github.com/vaebe/ccui/issues/63) | 06、11         | 6.1      | VitePress 首页、三类入口和主题切换可用，按现有导出展示导航，支持深链接                                                                                            |
| 39B  | [在线设计工具 #64](https://github.com/vaebe/ccui/issues/64)     | 39A            | 6.2      | 可编辑和重置主题、搜索复制图标、复制出的示例可用                                                                                                                  |
| 40   | [助手完整流程 #65](https://github.com/vaebe/ccui/issues/65)     | 05、31–36、39A | 5.6、6.3 | 正式组件复跑五个原型、四语和 B07–B11。延迟回传时连续停止 10 次只发一次事件，并行任务互不干扰。记录首个完整对话与渲染组合数据。使用模拟应用，不依赖 39B 或辅助卡片 |

## 7 · 交付

| 编号 | 任务                                                          | 直接依赖    | 对应交付                | 可演示或复核的结果                                                                                                                                 |
| ---- | ------------------------------------------------------------- | ----------- | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 41   | [安装与升级示例 #66](https://github.com/vaebe/ccui/issues/66) | 29、31–38   | 5.6、5.7、7.3           | 汇总 36 个 AI 入口的导出、类型和示例。用同批归档分别安装基础包与基础加 AI 组合，验证依赖隔离，按迁移指南升级旧项目                                 |
| 42   | [最终交付 #67](https://github.com/vaebe/ccui/issues/67)       | 39B、40、41 | 6.1、6.3、7.1、7.2、7.4 | 对照公开清单核对全站导航和组件文档，复用有效报告并补齐候选版本回归与发布预演。对照 01、31、33、40 的基线，核销 32 项交付、60 条故事和 7 项审核意见 |
