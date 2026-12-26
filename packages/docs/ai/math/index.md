# Math 公式

将 TeX 公式渲染成 MathML。第二个示例模拟尚未接收完整的公式。

:::demo

```vue
<script setup lang="ts">
import { CcMath } from '@vaebe/ccui-ai'
</script>

<template>
  <p>完整公式</p>
  <CcMath content="x = \frac{1}{2}" />
  <p>公式不完整时显示原文</p>
  <CcMath content="x^{" />
</template>
```

:::

组件按需加载 KaTeX，关闭信任模式，使用浏览器原生 MathML 显示，无需额外字体。

## API

### 按需引入

```ts
import { CcMath, type MathProps } from '@vaebe/ccui-ai/math'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性     | 类型      | 默认值  | 说明                             |
| -------- | --------- | ------- | -------------------------------- |
| content  | `string`  | 必填    | TeX 源码，无需添加美元符号。     |
| inline   | `boolean` | `false` | 在行内排版公式。                 |
| ui       | `object`  | —       | 为 `root`、`fallback` 指定类名。 |
| unstyled | `boolean` | `false` | 关闭组件的默认外观。             |

### Slots

| 插槽     | 作用域参数          | 说明                                   |
| -------- | ------------------- | -------------------------------------- |
| fallback | `{content: string}` | 加载中或渲染失败时显示，默认保留原文。 |
