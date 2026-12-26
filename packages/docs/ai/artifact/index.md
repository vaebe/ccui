# CcArtifact 生成内容

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcArtifact, type ArtifactItem } from '@vaebe/ccui-ai'
const artifact: ArtifactItem = { id: 'report', title: '项目周报', content: '周五上线' }
const selected = ref<ArtifactItem>()
</script>
<template>
  <cc-artifact :artifact="artifact" @open="selected = $event" />
  <output>{{ selected?.id }}</output>
</template>
```

:::

## API

必填属性 `artifact` 接收 `ArtifactItem`。`id` 为字符串或数字，`title` 为标题。可选的 `content` 是保留换行的纯文本，内容更新时直接刷新。

点击标题触发 `open(artifact)`，返回完整记录。默认插槽接收 `{ artifact }`，替换正文。

从 `@vaebe/ccui-ai` 导入 `ArtifactProps`。用 `ui` 为 root、title、content 添加类名，`unstyled` 关闭默认外观。
