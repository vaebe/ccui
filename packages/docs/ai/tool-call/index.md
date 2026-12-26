# CcToolCall 工具调用

应用决定何时进入下一步。示例仅切换展示状态，不会写入文件。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcToolCall, CcApproval, CcToolResult, type ToolCallStatus, type ApprovalDecision } from '@vaebe/ccui-ai'
const status = ref<ToolCallStatus>('approval')
function decide(event: ApprovalDecision) {
  status.value = event.decision === 'approve' ? 'running' : 'cancelled'
}
</script>
<template>
  <cc-tool-call call-id="meeting" operation="整理会议记录并保存摘要" target="摘要.md" :status="status">
    <template #approval="call"><cc-approval v-bind="call" @decide="decide" /></template>
    <template #progress>
      <progress value="1" max="2" aria-label="保存进度" />
      <cc-button @click="status = 'finished'">模拟完成</cc-button>
    </template>
    <template #result="call"><cc-tool-result v-bind="call" status="success" /></template>
  </cc-tool-call>
</template>
```

:::

## API

从 `@vaebe/ccui-ai/tool-call` 导入 `CcToolCall`、`ToolInvocation`、`ToolCallProps` 和 `ToolCallStatus`。

- `ToolInvocation` 包含必填的 `callId`（字符串或数字）、`operation` 和 `target`（字符串）。每次尝试使用独立标识。
- `status` 默认为 approval。approval、running、finished 分别显示 approval、progress、result 插槽，插槽参数为当前调用。cancelled 只显示操作、目标和取消状态。
- `label` 可覆盖状态文字。`ui` 可设置 root、operation、target、status 类名。`unstyled` 关闭默认外观。
- 无自定义事件和快捷键。操作由插槽中的控件提供。
