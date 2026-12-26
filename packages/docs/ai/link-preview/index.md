# LinkPreview 链接预览

点击标题查看目标网址。组件只展示传入的内容，不抓取网页。应用应在跳转前校验地址。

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
  <p v-if="selected" role="status">目标网址 {{ selected.url }}</p>
</template>
```

:::

## API

### 按需引入

```ts
import { CcLinkPreview, type LinkPreviewProps } from '@vaebe/ccui-ai/link-preview'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性     | 类型       | 默认值  | 说明                                               |
| -------- | ---------- | ------- | -------------------------------------------------- |
| link     | `LinkInfo` | 必填    | 链接标题、地址和摘要。                             |
| ui       | `object`   | —       | 为 `root`、`title`、`content`、`detail` 指定类名。 |
| unstyled | `boolean`  | `false` | 关闭组件的默认外观。                               |

### Events

| 事件 | 回调参数         | 触发时机                     |
| ---- | ---------------- | ---------------------------- |
| open | `link: LinkInfo` | 点击标题时返回完整链接信息。 |

### Slots

| 插槽    | 作用域参数         | 说明           |
| ------- | ------------------ | -------------- |
| default | `{link: LinkInfo}` | 替换链接摘要。 |

### 相关类型

```ts
type LinkInfo = { title: string; url: string; description?: string }
```
