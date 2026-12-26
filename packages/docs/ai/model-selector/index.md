# ModelSelector 模型选择

模型列表由应用提供，选择后应用决定如何切换模型。可用键盘输入名称首字母选择。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcModelSelector } from '@vaebe/ccui-ai'
const current = ref('fast')
const models = [
  { value: 'fast', label: '快速响应' },
  { value: 'offline', label: '本地模型（离线）', disabled: true },
  { value: 'deep', label: '深入推理' },
]
</script>
<template>
  <cc-model-selector v-model="current" :options="models" />
</template>
```

:::

## 暂无可用模型

列表为空时会显示提示并禁止展开。

:::demo

```vue
<script setup lang="ts">
import { CcModelSelector } from '@vaebe/ccui-ai'
</script>
<template>
  <cc-model-selector :options="[]" label="空列表" />
</template>
```

:::

## API

### 按需引入

```ts
import { CcModelSelector, type ModelSelectorProps } from '@vaebe/ccui-ai/model-selector'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性        | 类型                     | 默认值  | 说明                                                      |
| ----------- | ------------------------ | ------- | --------------------------------------------------------- |
| modelValue  | `string`                 | —       | 用 `v-model` 绑定模型的 value。                           |
| options     | `readonly ModelOption[]` | —       | 每个 value 应为唯一的非空字符串。没有可选模型时自动禁用。 |
| disabled    | `boolean`                | `false` | 禁止切换。                                                |
| label       | `string`                 | `模型`  | 选择器的无障碍名称。                                      |
| placeholder | `string`                 | —       | 有可选项时提示选择模型，否则提示暂无可用模型。            |
| ui          | `object`                 | —       | 为 `root`、`option` 指定类名。                            |
| unstyled    | `boolean`                | `false` | 关闭组件的默认外观。                                      |

### Events

| 事件              | 回调参数              | 触发时机                       |
| ----------------- | --------------------- | ------------------------------ |
| update:modelValue | `value: string`       | 选择其他可用模型时更新绑定值。 |
| select            | `option: ModelOption` | 返回新选中的完整模型记录。     |

### 相关类型

```ts
type ModelOption = { value: string; label: string; disabled?: boolean }
```
