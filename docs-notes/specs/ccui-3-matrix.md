# CCUI 3.0 逐组件覆盖清单

[规格](./ccui-3.md) · [执行进度](./ccui-3-progress.md)

初始清单来自修订时的 E2E 覆盖配置和 AI 规划，代码基点为 22ad5442b959905996975d2bfcf6fbb4fcea5415。103 个旧入口中 34 个有单独门槛，另列 36 个计划入口。目标名为迁移预期，实际导出须在验收时核对。1.1 还需核查独立命令式入口、补充缺项并保存场景明细。

- 旧数为带该标签的场景数，一个场景可有多个标签。全库 425 个带标签场景，432 个注册浏览器测试，未据此判定用例通过。最低列保留原门槛，AI 入口从默认 2 例起，复杂场景可提高。新用例不能替代旧行为。
- 本表保留入口与门槛基线。阶段结束时用测试报告批量比对，差异记录在进度表。无需逐组件重复填写 14 个状态。
- 新增入口追加行。改名沿用原门槛，保留旧行为对应关系。共享能力使用参数化场景，独有行为补专门用例。

## 基础包

| 原入口            | 目标入口            | 旧数 | 最低 |
| ----------------- | ------------------- | ---- | ---- |
| Affix             | CcAffix             | 2    | 2    |
| Alert             | CcAlert             | 2    | 2    |
| Anchor            | CcAnchor            | 2    | 2    |
| AutoComplete      | CcAutoComplete      | 5    | 5    |
| Avatar            | CcAvatar            | 2    | 2    |
| BackTop           | CcBackTop           | 2    | 2    |
| Badge             | CcBadge             | 2    | 2    |
| BadgeRibbon       | CcBadgeRibbon       | 2    | 2    |
| BorderBeam        | CcBorderBeam        | 4    | 2    |
| Breadcrumb        | CcBreadcrumb        | 2    | 2    |
| BreadcrumbItem    | CcBreadcrumbItem    | 2    | 2    |
| Button            | CcButton            | 2    | 2    |
| Button3d          | CcButton3d          | 2    | 2    |
| ButtonGroup       | CcButtonGroup       | 2    | 2    |
| Calendar          | CcCalendar          | 2    | 2    |
| Card              | CcCard              | 2    | 2    |
| CardMeta          | CcCardMeta          | 2    | 2    |
| Carousel          | CcCarousel          | 5    | 2    |
| Cascader          | CcCascader          | 7    | 6    |
| CheckBox          | CcCheckBox          | 3    | 2    |
| CheckableTag      | CcCheckableTag      | 3    | 2    |
| CheckableTagGroup | CcCheckableTagGroup | 3    | 2    |
| Col               | CcCol               | 2    | 2    |
| Collapse          | CcCollapse          | 4    | 2    |
| CollapseItem      | CcCollapseItem      | 3    | 2    |
| ColorPicker       | CcColorPicker       | 5    | 5    |
| ConfigProvider    | CcConfigProvider    | 3    | 2    |
| Content           | CcContent           | 2    | 2    |
| DatePicker        | CcDatePicker        | 7    | 6    |
| Descriptions      | CcDescriptions      | 2    | 2    |
| DescriptionsItem  | CcDescriptionsItem  | 2    | 2    |
| Divider           | CcDivider           | 2    | 2    |
| Drawer            | CcDrawer            | 15   | 8    |
| Dropdown          | CcDropdown          | 8    | 5    |
| Empty             | CcEmpty             | 2    | 2    |
| Flex              | CcFlex              | 2    | 2    |
| FloatButton       | CcFloatButton       | 2    | 2    |
| Footer            | CcFooter            | 2    | 2    |
| Form              | CcForm              | 14   | 7    |
| FormItem          | CcFormItem          | 11   | 5    |
| FormList          | CcFormList          | 6    | 5    |
| FormProvider      | CcFormProvider      | 4    | 4    |
| Header            | CcHeader            | 2    | 2    |
| Icon              | CcIcon              | 2    | 2    |
| Image             | CcImage             | 3    | 2    |
| ImagePreview      | CcImagePreview      | 5    | 5    |
| Input             | CcInput             | 6    | 6    |
| InputNumber       | CcInputNumber       | 5    | 5    |
| InputOtp          | CcInputOtp          | 5    | 5    |
| InputSearch       | CcInputSearch       | 4    | 2    |
| Layout            | CcLayout            | 2    | 2    |
| Link              | CcLink              | 2    | 2    |
| Masonry           | CcMasonry           | 4    | 2    |
| Mentions          | CcMentions          | 5    | 2    |
| Menu              | CcMenu              | 6    | 6    |
| Message           | CcMessage           | 8    | 5    |
| Modal             | CcModal             | 18   | 8    |
| Notification      | CcNotification      | 9    | 5    |
| Pagination        | CcPagination        | 7    | 2    |
| Panel             | CcPanel             | 2    | 2    |
| Paragraph         | CcParagraph         | 2    | 2    |
| Popconfirm        | CcPopconfirm        | 6    | 5    |
| Popover           | CcPopover           | 8    | 5    |
| Progress          | CcProgress          | 2    | 2    |
| Radio             | CcRadio             | 2    | 2    |
| RadioGroup        | CcRadioGroup        | 3    | 2    |
| RangePicker       | CcRangePicker       | 8    | 6    |
| Rate              | CcRate              | 3    | 2    |
| Result            | CcResult            | 2    | 2    |
| Row               | CcRow               | 2    | 2    |
| Segmented         | CcSegmented         | 4    | 2    |
| Select            | CcSelect            | 10   | 7    |
| Sider             | CcSider             | 3    | 2    |
| Skeleton          | CcSkeleton          | 2    | 2    |
| SkeletonNode      | CcSkeletonNode      | 2    | 2    |
| Slider            | CcSlider            | 5    | 5    |
| Space             | CcSpace             | 2    | 2    |
| SpaceCompact      | CcSpaceCompact      | 2    | 2    |
| Spin              | CcSpin              | 2    | 2    |
| Splitter          | CcSplitter          | 5    | 5    |
| Steps             | CcSteps             | 3    | 2    |
| Switch            | CcSwitch            | 4    | 2    |
| Tab               | CcTab               | 4    | 4    |
| Table             | CcTable             | 16   | 8    |
| TableColumn       | CcTableColumn       | 2    | 2    |
| TableColumnGroup  | CcTableColumnGroup  | 2    | 2    |
| TableSummary      | CcTableSummary      | 2    | 2    |
| Tabs              | CcTabs              | 7    | 6    |
| Tag               | CcTag               | 2    | 2    |
| Text              | CcText              | 2    | 2    |
| Textarea          | CcTextarea          | 5    | 2    |
| TimePicker        | CcTimePicker        | 7    | 6    |
| TimeRangePicker   | CcTimeRangePicker   | 8    | 6    |
| Timeline          | CcTimeline          | 2    | 2    |
| TimelineItem      | CcTimelineItem      | 2    | 2    |
| Title             | CcTitle             | 2    | 2    |
| Tooltip           | CcTooltip           | 8    | 5    |
| Transfer          | CcTransfer          | 10   | 6    |
| Tree              | CcTree              | 13   | 8    |
| TreeSelect        | CcTreeSelect        | 7    | 7    |
| Typography        | CcTypography        | 2    | 2    |
| Upload            | CcUpload            | 9    | 8    |
| Watermark         | CcWatermark         | 2    | 2    |

## AI 包

| 原入口 | 目标入口            | 旧数 | 最低 |
| ------ | ------------------- | ---- | ---- |
| 新增   | CcBubble            | —    | 2    |
| 新增   | CcBubbleList        | —    | 2    |
| 新增   | CcSender            | —    | 2    |
| 新增   | CcConversations     | —    | 2    |
| 新增   | CcPrompts           | —    | 2    |
| 新增   | CcWelcome           | —    | 2    |
| 新增   | CcMessageActions    | —    | 2    |
| 新增   | CcAttachments       | —    | 2    |
| 新增   | CcSuggestion        | —    | 2    |
| 新增   | CcMarkdown          | —    | 2    |
| 新增   | CcCodeBlock         | —    | 2    |
| 新增   | CcMermaid           | —    | 2    |
| 新增   | CcMath              | —    | 2    |
| 新增   | CcCitation          | —    | 2    |
| 新增   | CcSources           | —    | 2    |
| 新增   | CcLinkPreview       | —    | 2    |
| 新增   | CcFileCard          | —    | 2    |
| 新增   | CcArtifact          | —    | 2    |
| 新增   | CcThinking          | —    | 2    |
| 新增   | CcToolCall          | —    | 2    |
| 新增   | CcToolResult        | —    | 2    |
| 新增   | CcTaskPlan          | —    | 2    |
| 新增   | CcTaskProgress      | —    | 2    |
| 新增   | CcApproval          | —    | 2    |
| 新增   | CcTerminal          | —    | 2    |
| 新增   | CcCodeDiff          | —    | 2    |
| 新增   | CcExecutionTimeline | —    | 2    |
| 新增   | CcModelSelector     | —    | 2    |
| 新增   | CcTokenUsage        | —    | 2    |
| 新增   | CcContextUsage      | —    | 2    |
| 新增   | CcVoiceInput        | —    | 2    |
| 新增   | CcAudioWaveform     | —    | 2    |
| 新增   | CcMemoryCard        | —    | 2    |
| 新增   | CcSkillCard         | —    | 2    |
| 新增   | CcAgentCard         | —    | 2    |
| 新增   | CcBranchSelector    | —    | 2    |
