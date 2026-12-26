# CcCodeDiff 代码差异

应用负责计算差异并保存结果。组件按纯文本展示，不应用补丁。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcCodeDiff } from '@vaebe/ccui-ai'
const diff = ref('-草稿')
</script>
<template>
  <cc-code-diff call-id="A" :diff="diff" />
  <button @click="diff = '-草稿\n+定稿'">更新差异</button>
</template>
```

:::

## API

从 `@vaebe/ccui-ai/code-diff` 或主入口导入 `CcCodeDiff` 和 `CodeDiffProps`。

必填字符串 `callId` 标识本次调用。`diff` 必填，类型为 `string`。行首的 `+` 和 `-` 分别标记新增和删除。

可用字符串 `label` 替换默认标题。`ui` 支持 root、content、line 区域的类名，`unstyled` 关闭默认外观。无插槽。

无事件。按 Tab 聚焦文本区，用方向键滚动长内容。
