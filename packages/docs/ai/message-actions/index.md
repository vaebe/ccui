# MessageActions 回复操作

在每条回复下方提供复制、重试和评价操作。示例只展示收到的操作请求。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcBubbleList, CcMessageActions, type MessageActionEvent } from '@vaebe/ccui-ai'
const items = [
  { id: 12, content: '周一验收。' },
  { id: 15, content: '周三发布。' },
]
const labels = { copy: '复制', retry: '重试', like: '赞', dislike: '踩' }
const result = ref<MessageActionEvent>()
</script>

<template>
  <cc-bubble-list :items="items">
    <template #footer="{ item }">
      <cc-message-actions :message-id="item.id" @action="result = $event" />
    </template>
  </cc-bubble-list>
  <p v-if="result">
    已请求{{ labels[result.action] }}「{{ items.find((item) => item.id === result?.messageId)?.content }}」
  </p>
</template>
```

:::

## API

### 按需引入

```ts
import { CcMessageActions, type MessageActionsProps } from '@vaebe/ccui-ai/message-actions'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性      | 类型                                     | 默认值   | 说明                                               |
| --------- | ---------------------------------------- | -------- | -------------------------------------------------- |
| messageId | `string \| number`                       | 必填     | 回复的唯一标识。                                   |
| actions   | `readonly MessageAction[]`               | 全部操作 | 按数组顺序显示操作，默认依次为复制、重试、赞、踩。 |
| labels    | `Partial<Record<MessageAction, string>>` | —        | 覆盖各操作的按钮提示。                             |
| ui        | `object`                                 | —        | 为 `root`、`button` 指定类名。                     |
| unstyled  | `boolean`                                | `false`  | 关闭组件的默认外观。                               |

### Events

| 事件   | 回调参数                    | 触发时机                                     |
| ------ | --------------------------- | -------------------------------------------- |
| action | `event: MessageActionEvent` | 用户点击某一操作时触发，具体行为由应用实现。 |

### Slots

| 插槽    | 作用域参数                               | 说明               |
| ------- | ---------------------------------------- | ------------------ |
| default | `{action: MessageAction, label: string}` | 替换按钮内的图标。 |

### 相关类型

```ts
type MessageAction = 'copy' | 'retry' | 'like' | 'dislike'
type MessageActionEvent = { messageId: string | number; action: MessageAction }
```
