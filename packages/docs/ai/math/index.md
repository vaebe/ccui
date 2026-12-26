# CcMath 公式

:::demo

```vue
<script setup lang="ts">
import { CcMath } from '@vaebe/ccui-ai'
</script>

<template>
  <CcMath content="x = \frac{1}{2}" />
  <CcMath content="x^{" />
</template>
```

:::

## API

从 `@vaebe/ccui-ai/math` 导入 `CcMath` 和类型 `MathProps`。

- `content` 必填，传入不带美元符的 TeX 字符串。按需加载 KaTeX，关闭信任选项。使用浏览器原生 MathML 显示，无需额外字体样式。
- `inline` 默认为 false。设为 true 可嵌在句子里。
- 加载中或解析失败时显示原文，用 `#fallback="{ content }"` 定制。
- `ui` 支持 root、fallback 类名。`unstyled` 去掉默认外观。
