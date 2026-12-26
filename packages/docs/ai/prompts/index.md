# CcPrompts 推荐问题

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcPrompts, type PromptItem } from '@vaebe/ccui-ai'
const items: PromptItem[] = [
  { id: 1, label: '本周有哪些待办？' },
  { id: 2, label: '什么时候发布？' },
]
const selected = ref('')
</script>

<template>
  <cc-prompts :items="items" @select="selected = $event.label" />
  <p>草稿：{{ selected }}</p>
</template>
```

:::

## API

必传 `items: readonly PromptItem[]`。每项包含唯一的 `id: string | number` 和 `label: string`，可用 `disabled: true` 禁用。用 `item` 插槽的 `{ item }` 定制按钮内容。

`select` 事件返回所选的 `PromptItem`。应用决定填入草稿或直接发送。

从 `@vaebe/ccui-ai/prompts` 或包根导入组件和 `PromptsProps`。用 `ui` 为 root、button 传入类名，`unstyled` 关闭默认外观并保留布局。
