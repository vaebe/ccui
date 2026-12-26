# CcTokenUsage Token 用量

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

| 属性                                | 说明                                                                |
| ----------------------------------- | ------------------------------------------------------------------- |
| input、output                       | 输入和输出的 Token 数。传入任一项即可在浮层中显示明细               |
| total                               | 优先使用传入的总量。未传时，仅在输入和输出都已知时求和              |
| limit                               | 正整数上限。总量和上限都已知时显示圆环，超出时保留真实百分比        |
| label                               | 浮层标题和无障碍名称                                                |
| inputLabel、outputLabel、totalLabel | 自定义用量明细标题                                                  |
| ui、unstyled                        | 支持 root、ring、popover、input、output、total 区域，或关闭默认外观 |

数量须为非负安全整数，未知值显示为 `—`，实际零值显示为 `0`。展示上下文窗口时，传入应用提供的实际占用量和模型上限。单次请求的输入与输出之和未必等于当前上下文占用。

从 `@vaebe/ccui-ai/token-usage` 或包根导入 `CcTokenUsage` 和类型 `TokenUsageProps`。
