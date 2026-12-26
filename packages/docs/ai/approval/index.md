# CcApproval 授权选择

先展示操作与目标，再让用户选择。这个示例用手动回传模拟等待，期间两个按钮都会锁定。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcApproval, type ApprovalDecision } from '@vaebe/ccui-ai'
const choice = ref<ApprovalDecision>()
const confirmed = ref(false)
</script>
<template>
  <p>保存会议摘要到 摘要.md</p>
  <cc-approval
    v-if="!confirmed"
    call-id="meeting"
    operation="保存会议摘要"
    target="摘要.md"
    @decide="choice = $event"
  />
  <cc-button v-if="choice && !confirmed" @click="confirmed = true">模拟应用确认</cc-button>
  <p v-if="confirmed">{{ choice?.decision === 'approve' ? '已同意' : '已取消' }}</p>
</template>
```

:::

## API

从 `@vaebe/ccui-ai/approval` 导入 `CcApproval`、`ApprovalProps` 和 `ApprovalDecision`。

- 必填 `callId`（字符串或数字）、`operation`（操作文字）、`target`（目标文字）。`pending` 为布尔值，默认 false，可用于恢复等待中的界面。
- `decide` 事件携带三个必填字段和 `decision: 'approve' | 'reject'`。同一实例对每个调用只发送一次。应用确认后移除选择区，重新授权时使用新调用标识。
- `labels` 对象可覆盖 approve、reject、waiting 文案。Tab 聚焦，Enter 或空格提交。无插槽。
- `ui` 可设置 root、actions、approve、reject、waiting 的类名。`unstyled` 关闭默认外观。
