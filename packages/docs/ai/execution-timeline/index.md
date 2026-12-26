# CcExecutionTimeline 执行时间线

重试使用新的调用标识，原记录由应用保留。列表按传入顺序展示。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcExecutionTimeline, type ExecutionEntry } from '@vaebe/ccui-ai'
const entries = ref<ExecutionEntry[]>([{ callId: 'A', title: '保存摘要', status: 'failed', result: '只读目录' }])
</script>
<template>
  <cc-execution-timeline :entries="entries" />
  <button
    :disabled="entries.length > 1"
    @click="entries.push({ callId: 'B', title: '保存摘要', status: 'success', result: '已写入副本' })"
  >
    追加重试记录
  </button>
</template>
```

:::

## API

从 `@vaebe/ccui-ai/execution-timeline` 或主入口导入 `CcExecutionTimeline` 和 `ExecutionTimelineProps`。

`entries` 必填，类型为 `readonly ExecutionEntry[]`。每条记录提供唯一 `callId`、标题 `title` 和状态 `status`。`ExecutionStatus` 支持 `running`、`success`、`failed`、`stopped`、`rejected`。可传字符串 `statusLabel` 覆盖状态文案、`result` 展示结果或错误。

可用字符串 `label` 替换默认标题。`ui` 支持 root、entry、status、result 区域的类名，`unstyled` 关闭默认外观。无插槽。

无事件。仅供阅读，无键盘操作。
