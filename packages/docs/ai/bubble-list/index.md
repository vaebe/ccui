# BubbleList 消息列表

按消息顺序展示对话。每条消息使用稳定的 id，追加回答时保留既有消息的标识。

:::demo

```vue
<script setup lang="ts">
import { CcButton } from '@vaebe/ccui'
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

### 按需引入

```ts
import { CcBubbleList, type BubbleListProps } from '@vaebe/ccui-ai/bubble-list'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性     | 类型                        | 默认值  | 说明                                         |
| -------- | --------------------------- | ------- | -------------------------------------------- |
| items    | `readonly BubbleListItem[]` | 必填    | 按顺序展示消息，省略 role 时使用 assistant。 |
| ui       | `object`                    | —       | 为 `root`、`item` 指定类名。                 |
| unstyled | `boolean`                   | `false` | 关闭组件的默认外观。                         |

### Slots

| 插槽    | 作用域参数                              | 说明           |
| ------- | --------------------------------------- | -------------- |
| header  | `{item: BubbleListItem, index: number}` | 消息头部。     |
| content | `{item: BubbleListItem, index: number}` | 替换正文。     |
| footer  | `{item: BubbleListItem, index: number}` | 消息底部操作。 |
| avatar  | `{item: BubbleListItem, index: number}` | 消息头像。     |

### 相关类型

```ts
type BubbleRole = 'assistant' | 'user' | 'system'
type BubbleListItem = { id: string | number; role?: BubbleRole; content: string; roleLabel?: string }
```
