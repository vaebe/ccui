# CcCitation 引用标记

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
  <output>{{ active?.title }}</output>
</template>
```

:::

## API

必填属性 `sources` 是只读的 `SourceItem[]`。每项提供唯一的 `id`（字符串或数字）和 `title`（字符串），可选 `description` 与 `url`。引用和列表应共用同一个数组。

必填属性 `sourceId` 按类型和值匹配来源，编号从 1 开始，随列表顺序更新。匹配失败时显示不可点击的提示，可用 `missingLabel` 替换。默认插槽自定义标记。

默认插槽接收 `{ source, number }`。点击引用触发 `select(source)`，由应用处理选中的记录。

从 `@vaebe/ccui-ai` 导入 `CitationProps`。用 `ui` 为 root、marker 添加类名，`unstyled` 关闭默认外观。
