# Welcome 欢迎内容

为新对话提供标题、简短说明和第一步操作。

:::demo

```vue
<script setup lang="ts">
import { CcButton } from '@vaebe/ccui'
import { ref } from 'vue'
import { Sparkles, ArrowRight } from '@vaebe/ccui-icons'
import { CcWelcome } from '@vaebe/ccui-ai'
const started = ref(false)
</script>

<template>
  <cc-welcome description="粘贴一段会议记录，提取决定、负责人和截止日期。">
    <template #title
      ><span style="display: inline-flex; align-items: center; gap: 10px"
        ><Sparkles :size="22" />欢迎回来</span
      ></template
    >
    <cc-button @click="started = true">整理会议<ArrowRight :size="16" /></cc-button>
  </cc-welcome>
  <p v-if="started">请选择会议记录。</p>
</template>
```

:::

## API

### 按需引入

```ts
import { CcWelcome, type WelcomeProps } from '@vaebe/ccui-ai/welcome'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性        | 类型      | 默认值  | 说明                                         |
| ----------- | --------- | ------- | -------------------------------------------- |
| title       | `string`  | —       | 欢迎标题。                                   |
| description | `string`  | —       | 标题下方的说明。                             |
| ui          | `object`  | —       | 为 `root`、`title`、`description` 指定类名。 |
| unstyled    | `boolean` | `false` | 关闭组件的默认外观。                         |

### Slots

| 插槽        | 作用域参数 | 说明                     |
| ----------- | ---------- | ------------------------ |
| title       | —          | 替换标题，可搭配图标。   |
| description | —          | 替换说明文字。           |
| default     | —          | 在说明下方放置快捷操作。 |
