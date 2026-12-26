# Textarea 多行文本

输入和编辑多行文本，可根据内容自动调整高度。

## 基本使用

使用 `v-model` 绑定多行文本。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const value = ref('')
</script>

<template>
  <c-textarea v-model="value" placeholder="请输入" :rows="3" />
</template>
```

:::

## 自动调整高度

`autoSize` 支持 `boolean | { minRows, maxRows }` 三种形态：

- `false`（默认）：固定 `rows`。
- `true`：高度跟随内容，无上限。
- 对象：限制最小 / 最大行数。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const v1 = ref('')
const v2 = ref('')
</script>

<template>
  <c-flex vertical :gap="12">
    <c-textarea v-model="v1" :auto-size="true" placeholder="autoSize=true 跟随内容" />
    <c-textarea v-model="v2" :auto-size="{ minRows: 2, maxRows: 6 }" placeholder="autoSize={ minRows:2, maxRows:6 }" />
  </c-flex>
</template>
```

:::

## 字符计数

`showCount` 支持 `boolean | { formatter }`，与 `maxLength` 配合显示 `N / max`。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const v1 = ref('')
const v2 = ref('')
</script>

<template>
  <c-flex vertical :gap="12">
    <c-textarea v-model="v1" :show-count="true" :max-length="100" placeholder="默认 N / max" />
    <c-textarea
      v-model="v2"
      :show-count="{ formatter: ({ count, maxLength }) => `${count} 字 / ${maxLength}` }"
      :max-length="50"
      placeholder="自定义 formatter"
    />
  </c-flex>
</template>
```

:::

## 清除按钮

启用 `allowClear` 后可一键清空内容。传入 `{ clearIcon }` 可替换默认图标，例如用 `h(Eraser)` 显示橡皮擦。

:::demo

```vue
<script setup lang="ts">
import { h, ref } from 'vue'
import { Eraser } from '@vaebe/ccui-icons/icons/eraser'
const v1 = ref('可以清除')
const v2 = ref('自定义图标')
const clearIcon = h(Eraser)
</script>

<template>
  <c-flex vertical :gap="12">
    <c-textarea v-model="v1" allow-clear placeholder="默认清除按钮" />
    <c-textarea v-model="v2" :allow-clear="{ clearIcon }" placeholder="自定义清除图标" />
  </c-flex>
</template>
```

:::

## 校验状态

使用 `status` 显示警告或错误状态。

:::demo

```vue
<template>
  <c-flex vertical :gap="12">
    <c-textarea status="error" placeholder="error 态" />
    <c-textarea status="warning" placeholder="warning 态" />
  </c-flex>
</template>
```

:::

## 外观变体

录入组件统一 `variant` 形态。四档：`outlined`（默认）/ `filled` / `borderless` / `underlined`。

:::demo

```vue
<template>
  <div style="margin-bottom: 12px">
    <c-segmented v-model="variant" :options="['outlined', 'filled', 'borderless', 'underlined']" />
  </div>
  <c-textarea v-model="value" :variant="variant" :rows="3" placeholder="切换 variant 观察样式" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
const variant = ref('outlined')
const value = ref('')
</script>
```

:::

## API

### Props

| 属性名       | 说明                                                                          | 类型                                                | 默认值     |
| ------------ | ----------------------------------------------------------------------------- | --------------------------------------------------- | ---------- |
| modelValue   | 绑定值（v-model）                                                             | `string`                                            | —          |
| defaultValue | 非受控初值，仅首次挂载使用                                                    | `string`                                            | —          |
| placeholder  | 占位符                                                                        | `string`                                            | —          |
| rows         | 原生 rows，autoSize 开启时忽略                                                | `number`                                            | `2`        |
| autoSize     | 高度自适应                                                                    | `boolean \| { minRows?: number; maxRows?: number }` | `false`    |
| allowClear   | 是否显示清除按钮                                                              | `boolean \| { clearIcon?: VNode \| string }`        | `false`    |
| showCount    | 显示字符计数                                                                  | `boolean \| { formatter?: (info) => string }`       | `false`    |
| maxLength    | 最大长度（透传原生 maxlength）                                                | `number`                                            | —          |
| size         | 兼容 `small`、`default`、`large`，分别对应 sm、md、lg                         | `xs`、`sm`、`md`、`lg`、`xl`                        | `default`  |
| disabled     | 是否禁用                                                                      | `boolean`                                           | `false`    |
| readonly     | 是否只读                                                                      | `boolean`                                           | `false`    |
| status       | 校验状态，Form 联动会自动透传                                                 | `'' \| 'error' \| 'warning'`                        | `''`       |
| resize       | 原生 textarea CSS resize，autoSize=true 时强制 none                           | `'none' \| 'both' \| 'horizontal' \| 'vertical'`    | `vertical` |
| classNames   | 为指定区域添加类名，可用区域为 `root`、`textarea`、`count`                    | `Partial<Record<区域名, string>>`                   | —          |
| styles       | 设置与 `classNames` 相同区域的内联样式                                        | `Partial<Record<区域名, CSSProperties>>`            | —          |
| ui           | 为指定区域添加类名，可用区域为 `root`、`textarea`、`clear`、`count`、`suffix` | `Partial<Record<区域名, string>>`                   | —          |
| unstyled     | 是否移除默认外观                                                              | `boolean`                                           | `false`    |

### Events

| 事件名            | 说明                              | 回调参数     |
| ----------------- | --------------------------------- | ------------ |
| update:modelValue | 绑定值改变时触发（v-model）       | `value`      |
| input             | 输入时触发                        | `value`      |
| change            | 失焦时触发                        | `value`      |
| focus             | 获得焦点                          | `event`      |
| blur              | 失去焦点                          | `event`      |
| clear             | 点击清除按钮时触发                | —            |
| press-enter       | Enter（不含 Shift/Ctrl/Alt/Meta） | `event`      |
| resize            | autoSize 引起的高度变化           | `{ height }` |

### Slots

| 插槽名 | 说明                 | 作用域参数 |
| ------ | -------------------- | ---------- |
| suffix | 文本框下方的附加内容 | —          |
