# CcBubbleList 消息列表

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcBubbleList, type BubbleListItem } from '@vaebe/ccui-ai'
const items = ref<BubbleListItem[]>([{ id: 7, role: 'user', content: '什么时候发布？' }])
</script>

<template>
  <cc-bubble-list :items="items">
    <template #header="{ item }">{{ item.role === 'user' ? '我' : '项目助手' }}</template>
  </cc-bubble-list>
  <cc-button :disabled="items.length > 1" @click="items.push({ id: 2, content: '周三发布。' })">追加回复</cc-button>
</template>
```

:::

## API

必传 `items: readonly BubbleListItem[]`。每条提供稳定且唯一的 `id: string | number` 和 `content: string`。可选 `role: BubbleRole`（默认 assistant）和 `roleLabel: string`。按输入顺序展示，支持原位追加文本。应用管理滚动位置与数据流。

`avatar`、`header`、`content` 和 `footer` 插槽接收 `{ item, index }`。可在正文插槽渲染富文本，或在底部插槽放 CcMessageActions。

从 `@vaebe/ccui-ai/bubble-list` 或包根导入组件和 `BubbleListProps`。用 `ui` 为 root、item 传入类名，`unstyled` 关闭默认外观并保留布局。
