# Conversations 会话列表

选择会话切换当前记录。已禁用的会话无法选中。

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
  <p>当前会话为「{{ items.find((item) => item.id === selected)?.label }}」</p>
</template>
```

:::

## API

### 按需引入

```ts
import { CcConversations, type ConversationsProps } from '@vaebe/ccui-ai/conversations'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性       | 类型                          | 默认值  | 说明                                   |
| ---------- | ----------------------------- | ------- | -------------------------------------- |
| items      | `readonly ConversationItem[]` | 必填    | 按展示顺序传入选项，每项使用唯一标识。 |
| modelValue | `string \| number`            | —       | 使用 `v-model` 绑定当前会话标识。      |
| ui         | `object`                      | —       | 为 `root`、`button` 指定类名。         |
| unstyled   | `boolean`                     | `false` | 关闭组件的默认外观。                   |

### Events

| 事件              | 回调参数                 | 触发时机                     |
| ----------------- | ------------------------ | ---------------------------- |
| update:modelValue | `id: string \| number`   | 选择会话时更新绑定值。       |
| select            | `item: ConversationItem` | 激活可用选项时返回完整记录。 |

### Slots

| 插槽 | 作用域参数                 | 说明           |
| ---- | -------------------------- | -------------- |
| item | `{item: ConversationItem}` | 替换选项内容。 |

### 相关类型

```ts
type ConversationItem = { id: string | number; label: string; disabled?: boolean }
```
