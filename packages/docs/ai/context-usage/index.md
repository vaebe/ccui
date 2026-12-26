# CcContextUsage 上下文占用

查看当前上下文已占用的 Token 和模型上限。超出上限时保留真实用量。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcContextUsage } from '@vaebe/ccui-ai'
const used = ref<number>()
</script>
<template>
  <cc-context-usage :used="used" :limit="100" />
  <button @click="used = 0">清空</button>
  <button @click="used = 120">超出</button>
</template>
```

:::

## API

`used` 是已用数量，`limit` 是上限，均为非负安全整数。缺失或无效的值显示为 `—`。用量已知且上限大于零时显示占用条，填充最多为 100%。`label` 自定义标题。

从 `@vaebe/ccui-ai/context-usage` 或 `@vaebe/ccui-ai` 导入 `CcContextUsage` 和类型 `ContextUsageProps`。`ui` 支持为 root、value、track、fill 传入类名。`unstyled` 关闭默认外观，保留结构与交互。
