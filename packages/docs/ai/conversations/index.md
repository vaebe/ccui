# CcConversations 会话列表

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcConversations, type ConversationItem } from '@vaebe/ccui-ai'
const items: ConversationItem[] = [
  { id: 1, label: '每周例会' },
  { id: 2, label: '发布计划' },
]
const selected = ref<string | number>(1)
</script>

<template>
  <cc-conversations :items="items" v-model="selected" />
  <p>当前会话 {{ selected }}</p>
</template>
```

:::

## API

必传 `items: readonly ConversationItem[]`。每项包含唯一的 `id: string | number` 和 `label: string`，可用 `disabled: true` 禁用。用 `item` 插槽的 `{ item }` 定制按钮内容。

用 `v-model` 绑定当前会话 ID（`modelValue` 和 `update:modelValue`）。`select` 事件返回所选的 `ConversationItem`。应用负责加载历史记录。

从 `@vaebe/ccui-ai/conversations` 或包根导入组件和 `ConversationsProps`。用 `ui` 为 root、button 传入类名，`unstyled` 关闭默认外观并保留布局。
