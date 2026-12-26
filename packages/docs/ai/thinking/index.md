# Thinking 生成摘要

只传入可以公开的摘要。用户按 Tab 聚焦标题后，用 Enter 或空格切换展开状态。生成结束时保留原来的展开状态。

:::demo

```vue
<script setup lang="ts">
import { CcButton } from '@vaebe/ccui'
import { ref } from 'vue'
import { CcThinking } from '@vaebe/ccui-ai'
const active = ref(true)
</script>
<template>
  <cc-thinking :generating="active" :summary="active ? '正在整理会议记录中的待办事项。' : '已整理出三条待办事项。'" />
  <cc-button @click="active = !active">切换生成状态</cc-button>
</template>
```

:::

## API

### 按需引入

```ts
import { CcThinking, type ThinkingProps } from '@vaebe/ccui-ai/thinking'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性       | 类型      | 默认值  | 说明                                           |
| ---------- | --------- | ------- | ---------------------------------------------- |
| generating | `boolean` | `false` | 切换生成中与完成状态。                         |
| summary    | `string`  | —       | 可展开的摘要。没有摘要和默认插槽时仅显示状态。 |
| label      | `string`  | —       | 覆盖当前状态文案。                             |
| ui         | `object`  | —       | 为 `root`、`status`、`summary` 指定类名。      |
| unstyled   | `boolean` | `false` | 关闭组件的默认外观。                           |

### Slots

| 插槽    | 作用域参数 | 说明           |
| ------- | ---------- | -------------- |
| default | —          | 替换摘要正文。 |
