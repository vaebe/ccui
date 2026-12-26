# Mermaid 图表

用 Mermaid 描述流程。图表渲染为静态图片，建议提供能说明流程的替代文字。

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

客户端按需加载 Mermaid，使用严格模式，关闭自动扫描和 HTML 标签。同一应用中直接使用 Mermaid 时，请留意共享的初始化配置。

## API

### 按需引入

```ts
import { CcMermaid, type MermaidProps } from '@vaebe/ccui-ai/mermaid'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性     | 类型      | 默认值  | 说明                                      |
| -------- | --------- | ------- | ----------------------------------------- |
| content  | `string`  | 必填    | Mermaid 源码，不包含 Markdown 围栏。      |
| alt      | `string`  | —       | 图片替代文字，未指定时使用源码。          |
| ui       | `object`  | —       | 为 `root`、`fallback`、`image` 指定类名。 |
| unstyled | `boolean` | `false` | 关闭组件的默认外观。                      |

### Slots

| 插槽     | 作用域参数          | 说明                                   |
| -------- | ------------------- | -------------------------------------- |
| fallback | `{content: string}` | 加载中或渲染失败时显示，默认保留原文。 |
