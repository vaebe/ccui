# CcLinkPreview 链接预览

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcLinkPreview, type LinkInfo } from '@vaebe/ccui-ai'
const link: LinkInfo = { title: '阅读指南', url: 'https://example.org/guide', description: '入门教程' }
const selected = ref<LinkInfo>()
</script>
<template>
  <cc-link-preview :link="link" @open="selected = $event" />
  <output>{{ selected?.url }}</output>
</template>
```

:::

## API

必填属性 `link` 接收 `LinkInfo`。`title` 和 `url` 为必填字符串，可选 `description` 为摘要。URL 仅显示为文本，不抓取网页。应用打开链接前应校验地址。

点击标题触发 `open(link)`，返回完整记录。默认插槽接收 `{ link }`，替换描述。

从 `@vaebe/ccui-ai` 导入 `LinkPreviewProps`。用 `ui` 为 root、title、content、detail 添加类名，`unstyled` 关闭默认外观。
