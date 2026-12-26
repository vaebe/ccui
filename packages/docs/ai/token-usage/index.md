# CcTokenUsage Token 用量

分别展示输入、输出和总量，方便核对本次对话的消耗。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcTokenUsage } from '@vaebe/ccui-ai'
const input = ref<number>()
</script>
<template>
  <cc-token-usage :input="input" :output="0" />
  <button @click="input = 12">更新</button>
  <cc-token-usage :total="0" label="本轮" />
</template>
```

:::

## API

`input`、`output`、`total` 接收非负安全整数。缺失或无效的值显示为 `—`，实际零值显示为 `0`。仅在未提供 `total` 且输入输出都已知时自动求和。

`label` 设置无障碍名称。`inputLabel`、`outputLabel` 和 `totalLabel` 分别替换三项标题。

从 `@vaebe/ccui-ai/token-usage` 或 `@vaebe/ccui-ai` 导入 `CcTokenUsage` 和类型 `TokenUsageProps`。`ui` 支持为 root、input、output、total 传入类名。`unstyled` 关闭默认外观，保留结构与交互。
