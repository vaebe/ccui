---
aside: false
sidebar: false
pageClass: icons-page
---

<script setup>
import Gallery from '../.vitepress/theme/tools/Gallery.vue'
</script>

# 图标

<ol class="icon-guide">
  <li><strong>安装图标包</strong><code>pnpm add @vaebe/ccui-icons</code></li>
  <li><strong>搜索并复制</strong>输入「书签」或 Bookmark，点击图标复制 Vue 示例。</li>
  <li><strong>在 Vue 中使用</strong>粘贴到新的 <code>.vue</code> 文件，修改 <code>size</code> 调整大小。</li>
</ol>

::: details 查看 Vue 示例和用法

```vue
<script setup>
import { Bookmark } from '@vaebe/ccui-icons'
</script>

<template>
  <Bookmark :size="24" />
</template>
```

已有组件只需将导入语句放进 `<script setup>`，再把 `<Bookmark :size="24" />` 放在模板里。图标默认继承文字颜色，也可以传入 `color`。

使用 CCUI 时，可以把图标放进按钮的 `#icon` 插槽。纯图标按钮用 `aria-label` 说明操作。

```vue
<template>
  <c-button type="text" circle aria-label="添加书签">
    <template #icon><Bookmark :size="20" /></template>
  </c-button>
</template>
```

按名称显示图标或设置旋转效果，参见 [Icon 图标组件](/components/icon/)。

:::

<Gallery />
