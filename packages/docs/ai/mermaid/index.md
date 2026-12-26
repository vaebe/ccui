# CcMermaid 图表

:::demo

```vue
<script setup lang="ts">
import { CcMermaid } from '@vaebe/ccui-ai'
</script>

<template>
  <CcMermaid content="graph LR; A[草稿]-->B[发布]" alt="从草稿到发布" />
</template>
```

:::

## API

从 `@vaebe/ccui-ai/mermaid` 导入 `CcMermaid` 和类型 `MermaidProps`。

- `content` 必填，传入图表源码字符串。客户端按需加载 Mermaid，使用严格模式，关闭自动扫描和 HTML 标签。应用若也直接使用 Mermaid，请注意同一模块共享初始化配置。
- `alt` 图片说明，默认使用源码。生成的 SVG 以静态图片显示，站点需允许 `img-src data:`。
- 加载中或渲染失败时展示原文，用 `#fallback="{ content }"` 定制。
- `ui` 支持 root、image、fallback 类名。`unstyled` 去掉默认外观。
