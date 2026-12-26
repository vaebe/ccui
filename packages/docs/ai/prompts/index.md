# Prompts 推荐问题

点击推荐问题将文字填入草稿，发送时机由应用决定。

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
  <p v-if="selected" role="status">草稿为「{{ selected }}」</p>
</template>
```

:::

## API

### 按需引入

```ts
import { CcPrompts, type PromptsProps } from '@vaebe/ccui-ai/prompts'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性     | 类型                    | 默认值  | 说明                                   |
| -------- | ----------------------- | ------- | -------------------------------------- |
| items    | `readonly PromptItem[]` | 必填    | 按展示顺序传入选项，每项使用唯一标识。 |
| ui       | `object`                | —       | 为 `root`、`button` 指定类名。         |
| unstyled | `boolean`               | `false` | 关闭组件的默认外观。                   |

### Events

| 事件   | 回调参数           | 触发时机                     |
| ------ | ------------------ | ---------------------------- |
| select | `item: PromptItem` | 激活可用选项时返回完整记录。 |

### Slots

| 插槽 | 作用域参数           | 说明           |
| ---- | -------------------- | -------------- |
| item | `{item: PromptItem}` | 替换选项内容。 |

### 相关类型

```ts
type PromptItem = { id: string | number; label: string; disabled?: boolean }
```
