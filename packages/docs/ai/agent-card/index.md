# AgentCard 智能体卡片

展示智能体的名称和职责。切换对话或分派任务由应用处理。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcAgentCard, type AgentCardItem } from '@vaebe/ccui-ai'

const item: AgentCardItem = { id: 1, title: '校对助手', description: '检查文稿' }
const selected = ref<string | number>()
</script>

<template>
  <cc-agent-card
    :item="item"
    :selected="selected === item.id"
    @select="selected = selected === $event ? undefined : $event"
  />
  <p>{{ selected === item.id ? '已选择' : '未选择' }}</p>
</template>
```

:::

## API

### 按需引入

```ts
import { CcAgentCard, type AgentCardProps } from '@vaebe/ccui-ai/agent-card'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性     | 类型                    | 默认值  | 说明                                                 |
| -------- | ----------------------- | ------- | ---------------------------------------------------- |
| item     | `AgentCardItem \| null` | —       | 卡片内容。没有记录或标题为空时显示占位内容并禁用。   |
| selected | `boolean`               | `false` | 当前是否选中，由应用更新。                           |
| ui       | `object`                | —       | 为 `root`、`kind`、`title`、`description` 指定类名。 |
| unstyled | `boolean`               | `false` | 关闭组件的默认外观。                                 |

### Events

| 事件   | 回调参数               | 触发时机                 |
| ------ | ---------------------- | ------------------------ |
| select | `id: string \| number` | 激活可用卡片时返回标识。 |

### 相关类型

```ts
type AgentCardItem = { id: string | number; title: string; description?: string; disabled?: boolean }
```
