# CcTaskProgress 任务进度

各次调用独立更新。示例用按钮模拟应用确认，停止期间仍可更新进度和部分结果。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcTaskProgress, type TaskStopEvent } from '@vaebe/ccui-ai'
const requested = ref<TaskStopEvent[]>([])
const stopped = ref(false)
const done = ref(false)
const otherStopped = ref(false)
</script>
<template>
  <cc-task-progress
    call-id="A"
    :status="stopped ? 'stopped' : 'running'"
    :percent="30"
    result="已读取第一页"
    @stop="requested.push($event)"
  />
  <cc-task-progress
    call-id="B"
    :status="otherStopped ? 'stopped' : done ? 'success' : 'running'"
    :percent="done ? 100 : 60"
    @stop="requested.push($event)"
  />
  <p v-for="item in requested" :key="item.callId">{{ item.callId }} {{ item.action }}</p>
  <button :disabled="!requested.some((item) => item.callId === 'A')" @click="stopped = true">确认 A 已停止</button>
  <button :disabled="!requested.some((item) => item.callId === 'B') || done" @click="otherStopped = true">
    确认 B 已停止</button
  ><button :disabled="otherStopped" @click="done = true">完成 B</button>
</template>
```

:::

## API

从 `@vaebe/ccui-ai/task-progress` 或主入口导入 `CcTaskProgress` 和 `TaskProgressProps`。

必填字符串 `callId` 标识本次调用。`status` 必填，可选 `running`、`success`、`failed`、`stopped`。可选 `percent` 为 0 到 100 的数字，省略表示进度未知。`result` 传入当前结果文本，停止后仍需保留。`stopLabel`、`stoppingLabel`、`statusLabel` 可覆盖默认文案。

可用字符串 `label` 替换默认标题。`ui` 支持 root、status、progress、result、stop 区域的类名，`unstyled` 关闭默认外观。无插槽。

执行时按 Enter 或空格触发停止按钮。`stop` 事件携带 `TaskStopEvent`，即 `{ callId, action: "stop" }`。同一次调用等待确认时只发送一次。应用负责中止任务并更新状态。
