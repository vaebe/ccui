# SkillCard 技能卡片

说明技能的用途。选中技能后，应用决定是否执行。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcSkillCard, type SkillCardItem } from '@vaebe/ccui-ai'

const item: SkillCardItem = { id: 1, title: '检索', description: '查阅项目资料' }
const selected = ref<string | number>()
</script>

<template>
  <cc-skill-card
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
import { CcSkillCard, type SkillCardProps } from '@vaebe/ccui-ai/skill-card'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性     | 类型                    | 默认值  | 说明                                                 |
| -------- | ----------------------- | ------- | ---------------------------------------------------- |
| item     | `SkillCardItem \| null` | —       | 卡片内容。没有记录或标题为空时显示占位内容并禁用。   |
| selected | `boolean`               | `false` | 当前是否选中，由应用更新。                           |
| ui       | `object`                | —       | 为 `root`、`kind`、`title`、`description` 指定类名。 |
| unstyled | `boolean`               | `false` | 关闭组件的默认外观。                                 |

### Events

| 事件   | 回调参数               | 触发时机                 |
| ------ | ---------------------- | ------------------------ |
| select | `id: string \| number` | 激活可用卡片时返回标识。 |

### 相关类型

```ts
type SkillCardItem = { id: string | number; title: string; description?: string; disabled?: boolean }
```
