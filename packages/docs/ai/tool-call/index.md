# ToolCall 工具调用

应用决定何时进入下一步。示例仅切换展示状态，不会写入文件。

:::demo

```vue
<script setup lang="ts">
import { CcButton } from '@vaebe/ccui'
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

### 按需引入

```ts
import { CcToolCall, type ToolCallProps } from '@vaebe/ccui-ai/tool-call'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性      | 类型               | 默认值       | 说明                                                  |
| --------- | ------------------ | ------------ | ----------------------------------------------------- |
| callId    | `string \| number` | 必填         | 本次调用的唯一标识。重试时使用新标识。                |
| operation | `string`           | 必填         | 操作名称。                                            |
| target    | `string`           | 必填         | 操作对象，例如文件路径。                              |
| status    | `ToolCallStatus`   | `'approval'` | 控制当前显示的插槽。取消后仅显示调用信息和状态。      |
| label     | `string`           | —            | 覆盖当前状态文案。                                    |
| ui        | `object`           | —            | 为 `root`、`operation`、`target`、`status` 指定类名。 |
| unstyled  | `boolean`          | `false`      | 关闭组件的默认外观。                                  |

### Slots

| 插槽     | 作用域参数       | 说明             |
| -------- | ---------------- | ---------------- |
| approval | `ToolInvocation` | 等待授权时显示。 |
| progress | `ToolInvocation` | 执行中显示。     |
| result   | `ToolInvocation` | 执行结束后显示。 |

### 相关类型

```ts
type ToolInvocation = { callId: string | number; operation: string; target: string }
type ToolCallStatus = 'approval' | 'running' | 'cancelled' | 'finished'
```
