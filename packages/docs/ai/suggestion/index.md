# Suggestion 输入建议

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

### 按需引入

```ts
import { CcSuggestion, type SuggestionProps } from '@vaebe/ccui-ai/suggestion'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性     | 类型                        | 默认值     | 说明                                                             |
| -------- | --------------------------- | ---------- | ---------------------------------------------------------------- |
| items    | `readonly SuggestionItem[]` | 必填       | 建议项列表。Sender 插入触发符与 value，省略 value 时使用 label。 |
| active   | `number`                    | `0`        | 用 `v-model:active` 绑定高亮项下标，从 0 开始。                  |
| id       | `string`                    | —          | 列表的 DOM 标识，默认自动生成。                                  |
| label    | `string`                    | `输入建议` | 列表的无障碍名称。                                               |
| ui       | `object`                    | —          | 为 `root`、`option` 指定类名。                                   |
| unstyled | `boolean`                   | `false`    | 关闭组件的默认外观。                                             |

### Events

| 事件          | 回调参数               | 触发时机                        |
| ------------- | ---------------------- | ------------------------------- |
| update:active | `index: number`        | 高亮项变化时更新下标。          |
| select        | `item: SuggestionItem` | 点击或按 Enter 时返回原始选项。 |
| cancel        | —                      | 按 Esc 时请求关闭。             |

### Slots

| 插槽    | 作用域参数               | 说明               |
| ------- | ------------------------ | ------------------ |
| default | `{item: SuggestionItem}` | 替换单个选项内容。 |

### 相关类型

```ts
type SuggestionItem = { trigger: '@' | '/'; label: string; value?: string }
```

### Exposes

通过组件实例的 `keydown(event: KeyboardEvent)` 转交外部编辑器的键盘事件。实例类型为 `SuggestionHandle`。
