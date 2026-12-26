# TaskProgress 任务进度

分别操作两个任务。点击“停止”后，应用确认前保留当前进度，另一个任务仍可继续。

:::demo

```vue
<script setup lang="ts">
import { CcButton } from '@vaebe/ccui'
import { ref } from 'vue'
import { CcTaskProgress, type TaskStopEvent } from '@vaebe/ccui-ai'
const tasks = ref([
  { id: 'A', label: '提取会议要点', percent: 30, stopped: false, pending: false },
  { id: 'B', label: '生成待办清单', percent: 60, stopped: false, pending: false },
])
function requestStop(event: TaskStopEvent) {
  const task = tasks.value.find((item) => item.id === event.callId)
  if (task) task.pending = true
}
function confirmStop(task: (typeof tasks.value)[number]) {
  task.stopped = true
  task.pending = false
}
</script>
<template>
  <div style="display: grid; gap: 16px">
    <div v-for="task in tasks" :key="task.id">
      <cc-task-progress
        :call-id="task.id"
        :label="task.label"
        :status="task.stopped ? 'stopped' : task.percent === 100 ? 'success' : 'running'"
        :percent="task.percent"
        :result="task.stopped ? '已保留当前草稿' : undefined"
        @stop="requestStop"
      />
      <cc-button v-if="task.pending" size="sm" @click="confirmStop(task)">确认停止</cc-button>
      <cc-button v-else-if="!task.stopped && task.percent < 100" size="sm" @click="task.percent = 100"
        >模拟完成</cc-button
      >
    </div>
  </div>
</template>
```

:::

## API

### 按需引入

```ts
import { CcTaskProgress, type TaskProgressProps } from '@vaebe/ccui-ai/task-progress'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性          | 类型                                              | 默认值     | 说明                                                         |
| ------------- | ------------------------------------------------- | ---------- | ------------------------------------------------------------ |
| callId        | `string`                                          | 必填       | 关联的调用标识。                                             |
| status        | `'running' \| 'success' \| 'failed' \| 'stopped'` | 必填       | 由应用回传当前状态。                                         |
| percent       | `number`                                          | —          | 进度限制在 0 到 100 之间，省略时表示未知。                   |
| result        | `string`                                          | —          | 当前结果，可在停止后保留部分内容。                           |
| label         | `string`                                          | `任务进度` | 标题文字。                                                   |
| stopLabel     | `string`                                          | `停止`     | 停止按钮文字。                                               |
| stoppingLabel | `string`                                          | `正在停止` | 等待确认时的提示。                                           |
| statusLabel   | `string`                                          | —          | 自定义当前状态文字。                                         |
| ui            | `object`                                          | —          | 为 `root`、`status`、`progress`、`result`、`stop` 指定类名。 |
| unstyled      | `boolean`                                         | `false`    | 关闭组件的默认外观。                                         |

### Events

| 事件 | 回调参数               | 触发时机                                                                     |
| ---- | ---------------------- | ---------------------------------------------------------------------------- |
| stop | `event: TaskStopEvent` | 执行中请求停止。同一调用等待确认时不会重复发送，应用负责中止任务并更新状态。 |

### 相关类型

```ts
type TaskStopEvent = { callId: string; action: 'stop' }
```
