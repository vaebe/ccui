# CcSources 来源列表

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

`activeId` 标出当前来源，`label` 自定义列表名称。优先显示描述，缺少描述时显示网址。默认插槽自定义编号后的内容。

默认插槽接收 `{ source, number }`。点击列表项触发 `select(source)`，由应用处理选中的记录。

从 `@vaebe/ccui-ai` 导入 `SourcesProps`。用 `ui` 为 root、item、title、detail 添加类名，`unstyled` 关闭默认外观。
