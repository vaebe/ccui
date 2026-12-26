# TokenUsage Token 用量

把指针移到模型名称旁的圆环上，或用 Tab 聚焦，查看占用比例和具体用量。切换模型可以比较同一份上下文在不同窗口中的占比。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcSelect } from '@vaebe/ccui'
import { CcTokenUsage } from '@vaebe/ccui-ai'

const limit = ref(258000)
const models = [
  { label: '标准模型', value: 258000 },
  { label: '长上下文模型', value: 512000 },
]
</script>

<template>
  <div style="display: flex; align-items: center; gap: 4px">
    <cc-token-usage label="上下文窗口" :total="229000" :limit="limit" />
    <cc-select v-model="limit" :options="models" aria-label="切换模型" variant="borderless" style="width: 152px" />
  </div>
</template>
```

:::

## 单次回复

没有上限时只显示总量。悬停查看输入与输出的精确数量。

:::demo

```vue
<script setup lang="ts">
import { CcTokenUsage } from '@vaebe/ccui-ai'
</script>

<template>
  <cc-token-usage label="本次回复" :input="2860" :output="340" />
</template>
```

:::

## API

### 按需引入

```ts
import { CcTokenUsage, type TokenUsageProps } from '@vaebe/ccui-ai/token-usage'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性        | 类型      | 默认值       | 说明                                                                |
| ----------- | --------- | ------------ | ------------------------------------------------------------------- |
| input       | `number`  | —            | 输入 Token 数。                                                     |
| output      | `number`  | —            | 输出 Token 数。                                                     |
| total       | `number`  | —            | 优先使用传入值。省略时仅在输入和输出都已知时相加。                  |
| limit       | `number`  | —            | 上限为正整数且总量已知时显示圆环，超出上限仍显示实际百分比。        |
| label       | `string`  | `Token 用量` | 自定义标题。                                                        |
| inputLabel  | `string`  | `输入`       | 输入量名称。                                                        |
| outputLabel | `string`  | `输出`       | 输出量名称。                                                        |
| totalLabel  | `string`  | `合计`       | 总量名称。                                                          |
| ui          | `object`  | —            | 为 `root`、`input`、`output`、`total`、`ring`、`popover` 指定类名。 |
| unstyled    | `boolean` | `false`      | 关闭组件的默认外观。                                                |

数量须为非负安全整数。未知值显示 `—`，零值显示 `0`。展示上下文窗口时应传入实际占用量，单次请求的输入与输出之和未必等于上下文占用。
