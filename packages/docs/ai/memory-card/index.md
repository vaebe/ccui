# CcMemoryCard 记忆卡片

展示应用提供的记忆。应用可用选中状态表示是否把这条记忆带入对话。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcMemoryCard, type MemoryCardItem } from '@vaebe/ccui-ai'

const item: MemoryCardItem = { id: 1, title: '偏好', description: '用中文回答' }
const selected = ref<string | number>()
</script>

<template>
  <cc-memory-card
    :item="item"
    :selected="selected === item.id"
    @select="selected = selected === $event ? undefined : $event"
  />
  <p>{{ selected === item.id ? '已选择' : '未选择' }}</p>
</template>
```

:::

## API

从 `@vaebe/ccui-ai/memory-card` 或主入口导入 `CcMemoryCard`、`MemoryCardProps` 和 `MemoryCardItem`。

| 属性     | 类型                                     | 说明                                                                                                                        |
| -------- | ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| item     | `MemoryCardItem \| null`                 | 提供唯一 id（字符串或数字）、标题 title、可选说明 description 和禁用标记 disabled。缺少条目或标题为空白时展示占位，禁止选择 |
| selected | `boolean`                                | 由应用控制是否选中，默认为 false                                                                                            |
| ui       | `Ui<'kind' \| 'title' \| 'description'>` | 自定义 root、类型、标题和说明的类名                                                                                         |
| unstyled | `boolean`                                | 关闭默认外观，保留布局和键盘焦点                                                                                            |

点击或按 Enter、空格会触发 `select(id: string | number)`。标题和说明按原文显示，内置类型和状态跟随 CcConfigProvider 的语言设置。
