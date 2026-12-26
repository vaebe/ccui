# ExecutionTimeline 执行时间线

重试使用新的调用标识，原记录由应用保留。列表按传入顺序展示。

:::demo

```vue
<script setup lang="ts">
import { CcButton } from '@vaebe/ccui'
import { ref } from 'vue'
import { CcExecutionTimeline, type ExecutionEntry } from '@vaebe/ccui-ai'
const entries = ref<ExecutionEntry[]>([{ callId: 'A', title: '保存摘要', status: 'failed', result: '只读目录' }])
</script>
<template>
  <cc-execution-timeline :entries="entries" />
  <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px">
    <cc-button
      size="sm"
      :disabled="entries.length > 1"
      @click="entries.push({ callId: 'B', title: '保存摘要', status: 'success', result: '已写入副本' })"
    >
      追加重试记录
    </cc-button>
  </div>
</template>
```

:::

## API

### 按需引入

```ts
import { CcExecutionTimeline, type ExecutionTimelineProps } from '@vaebe/ccui-ai/execution-timeline'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性     | 类型                        | 默认值       | 说明                                                                                        |
| -------- | --------------------------- | ------------ | ------------------------------------------------------------------------------------------- |
| entries  | `readonly ExecutionEntry[]` | 必填         | 每次尝试对应一条记录。用 callId 区分重试，statusLabel 覆盖状态文字，result 展示结果或错误。 |
| label    | `string`                    | `执行时间线` | 列表标题。                                                                                  |
| ui       | `object`                    | —            | 为 `root`、`entry`、`status`、`result` 指定类名。                                           |
| unstyled | `boolean`                   | `false`      | 关闭组件的默认外观。                                                                        |

### 相关类型

```ts
type ExecutionEntry = { callId: string; title: string; status: ExecutionStatus; statusLabel?: string; result?: string }
type ExecutionStatus = 'running' | 'success' | 'failed' | 'stopped' | 'rejected'
```
