# CcCodeBlock 代码块

:::demo

```vue
<script setup lang="ts">
import { CcCodeBlock } from '@vaebe/ccui-ai'
const source = 'function greet(name) {\n  return "Hi " + name\n}\n'
</script>

<template>
  <CcCodeBlock language="js" :content="source" />
</template>
```

:::

## API

从 `@vaebe/ccui-ai/code-block` 导入 `CcCodeBlock` 和类型 `CodeBlockProps`。

- `content` 必填字符串。复制时保留缩进与尾部换行。浏览器需要允许写入剪贴板。
- 提供 `language` 时按需加载 highlight.js 常用语言包。未知语言显示原文。`highlight` 默认为 true，可关闭。
- `copyLabel` 覆盖复制按钮文案。成功触发 `copy(content)`，失败触发 `copy-error(error)`。
- `ui` 支持 root、code、copy 类名。`unstyled` 去掉默认外观。
