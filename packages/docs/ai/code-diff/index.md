# CodeDiff 代码差异

行首的加号和减号分别表示新增与删除。应用负责计算差异，组件只展示文本，不应用补丁。

:::demo

```vue
<script setup lang="ts">
import { CcButton } from '@vaebe/ccui'
import { ref } from 'vue'
import { CcCodeDiff } from '@vaebe/ccui-ai'
const diff = ref('-周四发布\n+周五发布')
</script>
<template>
  <cc-code-diff call-id="A" :diff="diff" />
  <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px">
    <cc-button size="sm" @click="diff = diff.includes('周五') ? '-上午发布\n+下午发布' : '-周四发布\n+周五发布'"
      >切换差异</cc-button
    >
  </div>
</template>
```

:::

## API

### 按需引入

```ts
import { CcCodeDiff, type CodeDiffProps } from '@vaebe/ccui-ai/code-diff'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性     | 类型      | 默认值     | 说明                                     |
| -------- | --------- | ---------- | ---------------------------------------- |
| callId   | `string`  | 必填       | 关联的调用标识。                         |
| diff     | `string`  | 必填       | 由应用提供的差异文本，组件保留原始行序。 |
| label    | `string`  | `代码差异` | 标题文字。                               |
| ui       | `object`  | —          | 为 `root`、`content`、`line` 指定类名。  |
| unstyled | `boolean` | `false`    | 关闭组件的默认外观。                     |
