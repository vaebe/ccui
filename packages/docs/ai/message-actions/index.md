# CcMessageActions 回复操作

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcBubbleList, CcMessageActions, type MessageActionEvent } from '@vaebe/ccui-ai'
const items = [
  { id: 12, content: '周一验收。' },
  { id: 15, content: '周三发布。' },
]
const result = ref<MessageActionEvent>()
</script>

<template>
  <cc-bubble-list :items="items">
    <template #footer="{ item }">
      <cc-message-actions :message-id="item.id" @action="result = $event" />
    </template>
  </cc-bubble-list>
  <p v-if="result">已选择回复 {{ result.messageId }} 的 {{ result.action }} 操作</p>
</template>
```

:::

## API

必传 `messageId: string | number`。可用 `actions: readonly MessageAction[]` 控制可用操作和顺序，默认依次为 copy、retry、like、dislike。传 `labels: Partial<Record<MessageAction, string>>` 覆盖语言配置中的按钮文字，默认插槽接收 `{ action, label }`。

`action` 事件返回 `MessageActionEvent`，包含 `messageId` 和 `action`。应用负责复制、重试、保存评价和反馈结果。

从 `@vaebe/ccui-ai/message-actions` 或包根导入组件和 `MessageActionsProps`。用 `ui` 为 root、button 传入类名，`unstyled` 关闭默认外观并保留布局。
