# CcSuggestion 输入建议

单独使用时，聚焦列表后用方向键切换，按 Enter 或点击选择，按 Esc 取消。需要在输入框内自动触发时，使用 [CcSender](../sender/) 的 `suggestions`。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcSuggestion, type SuggestionItem } from '@vaebe/ccui-ai'

const items: SuggestionItem[] = [
  { trigger: '/', label: '摘要' },
  { trigger: '@', label: '小王' },
]
const message = ref('')
function choose(item: SuggestionItem) {
  message.value = item.trigger + item.label
}
</script>

<template>
  <cc-suggestion :items="items" @select="choose" @cancel="message = '已取消'" />
  <p v-if="message">{{ message }}</p>
</template>
```

:::

## API

从 `@vaebe/ccui-ai/suggestion` 导入 `CcSuggestion`、`SuggestionProps`、`SuggestionItem` 和 `SuggestionHandle`。

- `items` 必填。每项包含 `trigger`（`@` 或 `/`）、显示文字 `label` 和可选的插入文字 `value`。Sender 默认插入触发符和 label。
- `v-model:active` 绑定高亮项下标，默认 0。`select(item)` 返回原始选项，`cancel()` 通知应用取消。
- 默认插槽接收 `{ item }`。可指定列表 `id` 和无障碍名称 `label`，通过组件实例的 `keydown(event)` 转交外部编辑器的键盘事件。
- `ui` 支持 root、option。`unstyled` 关闭默认外观。
