# CcModelSelector 模型选择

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

`v-model` 绑定模型的字符串标识。`options` 接收 `readonly ModelOption[]`，每项包含唯一非空字符串 `value`、展示名称 `label` 和可选的 `disabled` 布尔值。列表为空或全部不可用时自动禁用，也可设置 `disabled` 禁用整个选择器。

`placeholder` 设置未选中时的提示，`label` 设置无障碍名称。选择时 `update:modelValue` 返回 `value`，`select` 返回对应的完整 `ModelOption`。

从 `@vaebe/ccui-ai/model-selector` 或 `@vaebe/ccui-ai` 导入 `CcModelSelector` 和类型 `ModelSelectorProps`、`ModelOption`。`ui` 支持为 root、option 传入类名。`unstyled` 关闭默认外观，保留结构与交互。
