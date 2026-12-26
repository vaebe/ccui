# ContextUsage 上下文占用

试着清空用量或模拟超过模型上限，查看进度条与实际数量的变化。

:::demo

```vue
<script setup lang="ts">
import { CcButton } from '@vaebe/ccui'
import { ref } from 'vue'
import { CcContextUsage } from '@vaebe/ccui-ai'
const used = ref(64)
</script>
<template>
  <cc-context-usage :used="used" :limit="100" />
  <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px">
    <cc-button size="sm" @click="used = 64">恢复示例</cc-button>
    <cc-button size="sm" @click="used = 0">清空</cc-button>
    <cc-button size="sm" @click="used = 120">超出</cc-button>
  </div>
</template>
```

:::

## API

### 按需引入

```ts
import { CcContextUsage, type ContextUsageProps } from '@vaebe/ccui-ai/context-usage'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性     | 类型      | 默认值       | 说明                                            |
| -------- | --------- | ------------ | ----------------------------------------------- |
| used     | `number`  | —            | 已占用的 Token 数量。                           |
| limit    | `number`  | —            | 上下文上限。用量已知且上限大于 0 时显示进度条。 |
| label    | `string`  | `上下文占用` | 覆盖标题。                                      |
| ui       | `object`  | —            | 为 `root`、`track`、`fill`、`value` 指定类名。  |
| unstyled | `boolean` | `false`      | 关闭组件的默认外观。                            |

数量须为非负安全整数，缺失或无效时显示 `—`。超出上限时进度条保持满格，数字仍显示真实用量。
