# TaskPlan 任务计划

应用可以随时调整步骤。计划不包含实际完成情况，实际进度交给同一调用的 CcTaskProgress。

:::demo

```vue
<script setup lang="ts">
import { CcButton } from '@vaebe/ccui'
import { ref } from 'vue'
import { CcTaskPlan } from '@vaebe/ccui-ai'
const steps = ref(['读取记录', '撰写摘要'])
</script>
<template>
  <cc-task-plan call-id="A" :steps="steps" />
  <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px">
    <cc-button
      size="sm"
      @click="steps = steps.length === 2 ? ['读取记录', '提取标题', '保存摘要'] : ['读取记录', '撰写摘要']"
      >调整计划</cc-button
    >
  </div>
</template>
```

:::

## API

### 按需引入

```ts
import { CcTaskPlan, type TaskPlanProps } from '@vaebe/ccui-ai/task-plan'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性     | 类型                | 默认值     | 说明                         |
| -------- | ------------------- | ---------- | ---------------------------- |
| callId   | `string`            | 必填       | 关联的调用标识。             |
| steps    | `readonly string[]` | 必填       | 计划步骤，按数组顺序编号。   |
| label    | `string`            | `任务计划` | 标题文字。                   |
| ui       | `object`            | —          | 为 `root`、`step` 指定类名。 |
| unstyled | `boolean`           | `false`    | 关闭组件的默认外观。         |
