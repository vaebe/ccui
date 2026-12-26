# CodeBlock 代码块

展示代码原文，点击复制按钮可复制包含缩进和换行的完整内容。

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

### 按需引入

```ts
import { CcCodeBlock, type CodeBlockProps } from '@vaebe/ccui-ai/code-block'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性      | 类型      | 默认值  | 说明                                 |
| --------- | --------- | ------- | ------------------------------------ |
| content   | `string`  | 必填    | 要展示和复制的源码。                 |
| language  | `string`  | —       | 高亮语言，未指定或不支持时显示原文。 |
| highlight | `boolean` | `true`  | 按需加载常用语言的语法高亮。         |
| copyLabel | `string`  | `复制`  | 复制按钮的提示文字。                 |
| ui        | `object`  | —       | 为 `root`、`code`、`copy` 指定类名。 |
| unstyled  | `boolean` | `false` | 关闭组件的默认外观。                 |

### Events

| 事件      | 回调参数          | 触发时机                   |
| --------- | ----------------- | -------------------------- |
| copy      | `content: string` | 写入剪贴板成功后返回原文。 |
| copyError | `error: unknown`  | 剪贴板写入失败时返回错误。 |
