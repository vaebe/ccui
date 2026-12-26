# Sources 来源列表

选择一条来源，在列表下方显示对应的摘要。通过 `activeId` 控制高亮项。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcSources, type SourceItem } from '@vaebe/ccui-ai'
const sources: SourceItem[] = [
  { id: 1, title: '发布计划', description: '周四完成回归测试，周五发布。' },
  { id: 2, title: '会议记录', description: '发布后由值班同事跟进反馈。' },
]
const active = ref<SourceItem>()
</script>
<template>
  <cc-sources :sources="sources" :active-id="active?.id" @select="active = $event" />
  <p v-if="active" role="status">{{ active.description }}</p>
</template>
```

:::

## API

### 按需引入

```ts
import { CcSources, type SourcesProps } from '@vaebe/ccui-ai/sources'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性     | 类型                    | 默认值     | 说明                                            |
| -------- | ----------------------- | ---------- | ----------------------------------------------- |
| sources  | `readonly SourceItem[]` | 必填       | 参考资料列表，编号从 1 开始，按数组顺序生成。   |
| activeId | `string \| number`      | —          | 当前高亮的来源标识。                            |
| label    | `string`                | `参考来源` | 来源列表的无障碍名称。                          |
| ui       | `object`                | —          | 为 `root`、`item`、`title`、`detail` 指定类名。 |
| unstyled | `boolean`               | `false`    | 关闭组件的默认外观。                            |

### Events

| 事件   | 回调参数             | 触发时机                     |
| ------ | -------------------- | ---------------------------- |
| select | `source: SourceItem` | 选中有效来源时返回原始记录。 |

### Slots

| 插槽    | 作用域参数                             | 说明                   |
| ------- | -------------------------------------- | ---------------------- |
| default | `{source: SourceItem, number: number}` | 自定义每条来源的内容。 |

### 相关类型

```ts
type SourceItem = { id: string | number; title: string; url?: string; description?: string }
```
