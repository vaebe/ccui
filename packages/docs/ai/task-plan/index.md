# CcTaskPlan 任务计划

应用可以随时调整步骤。计划不包含实际完成情况，实际进度交给同一调用的 CcTaskProgress。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcTaskPlan } from '@vaebe/ccui-ai'
const steps = ref(['读取记录', '撰写摘要'])
</script>
<template>
  <cc-task-plan call-id="A" :steps="steps" />
  <button @click="steps = ['提取标题', '保存摘要']">调整计划</button>
</template>
```

:::

## API

从 `@vaebe/ccui-ai/task-plan` 或主入口导入 `CcTaskPlan` 和 `TaskPlanProps`。

必填字符串 `callId` 标识本次调用。`steps` 必填，类型为 `readonly string[]`，按数组顺序展示。

可用字符串 `label` 替换默认标题。`ui` 支持 root、step 区域的类名，`unstyled` 关闭默认外观。无插槽。

无事件。仅供阅读，无键盘操作。
