# Citation 引用标记

正文引用和来源列表共用一份数据。点击任一条目，列表会高亮对应来源。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcCitation, CcSources, type SourceItem } from '@vaebe/ccui-ai'
const sources: SourceItem[] = [
  { id: 1, title: '发布计划', url: 'https://example.org/plan' },
  { id: 2, title: '会议记录', description: '周五发布' },
]
const active = ref<SourceItem>()
</script>
<template>
  <p>本周五发布<cc-citation :source-id="2" :sources="sources" @select="active = $event" /></p>
  <cc-sources :sources="sources" :active-id="active?.id" @select="active = $event" />
  <p v-if="active" role="status">当前来源为《{{ active.title }}》</p>
</template>
```

:::

## API

### 按需引入

```ts
import { CcCitation, type CitationProps } from '@vaebe/ccui-ai/citation'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性         | 类型                    | 默认值     | 说明                                             |
| ------------ | ----------------------- | ---------- | ------------------------------------------------ |
| sources      | `readonly SourceItem[]` | 必填       | 参考资料列表，编号从 1 开始，按数组顺序生成。    |
| sourceId     | `string \| number`      | 必填       | 按类型和值精确匹配来源标识，匹配失败时不可点击。 |
| missingLabel | `string`                | `来源缺失` | 未匹配时显示的提示。                             |
| ui           | `object`                | —          | 为 `root`、`marker` 指定类名。                   |
| unstyled     | `boolean`               | `false`    | 关闭组件的默认外观。                             |

### Events

| 事件   | 回调参数             | 触发时机                     |
| ------ | -------------------- | ---------------------------- |
| select | `source: SourceItem` | 选中有效来源时返回原始记录。 |

### Slots

| 插槽    | 作用域参数                             | 说明                 |
| ------- | -------------------------------------- | -------------------- |
| default | `{source: SourceItem, number: number}` | 自定义行内引用标记。 |

### 相关类型

```ts
type SourceItem = { id: string | number; title: string; url?: string; description?: string }
```
