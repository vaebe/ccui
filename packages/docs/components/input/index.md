# Input 输入框

输入和编辑单行文本。

## 基本使用

使用 `v-model` 绑定输入内容。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const value = ref('')
</script>

<template>
  <div>
    <c-input v-model="value" placeholder="请输入内容" />
  </div>
</template>

<style></style>
```

:::

## 不同尺寸

使用 `size` 调整组件尺寸。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const value1 = ref('')
const value2 = ref('')
const value3 = ref('')
</script>

<template>
  <div>
    <c-input v-model="value1" size="large" placeholder="大号输入框" class="mb-10" />
    <c-input v-model="value2" placeholder="默认输入框" class="mb-10" />
    <c-input v-model="value3" size="small" placeholder="小号输入框" />
  </div>
</template>

<style></style>
```

:::

## 禁用状态

设置 `disabled` 后，用户无法操作该控件。

:::demo

```vue
<template>
  <div>
    <c-input placeholder="禁用状态" disabled />
  </div>
</template>

<style></style>
```

:::

## 只读状态

设置 `readonly` 后仍可选中和复制文本。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const value = ref('只读内容')
</script>

<template>
  <div>
    <c-input v-model="value" readonly placeholder="只读状态" />
  </div>
</template>

<style></style>
```

:::

## 清空功能

设置 `clearable` 后，输入内容即可使用清除按钮。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const value = ref('可以清空的内容')
</script>

<template>
  <div>
    <c-input v-model="value" clearable placeholder="可清空的输入框" />
  </div>
</template>

<style></style>
```

:::

## 密码输入

设置 `type="password"` 隐藏输入内容，使用 `show-password` 允许切换可见性。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const value = ref('')
</script>

<template>
  <div>
    <c-input v-model="value" type="password" placeholder="密码输入框" class="mb-10" />
    <c-input v-model="value" type="password" show-password placeholder="可切换密码可见性" />
  </div>
</template>

<style></style>
```

:::

## 前置和后置内容

使用 `prepend` 和 `append` 在输入区域两端添加固定内容。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const value = ref('')
</script>

<template>
  <div>
    <c-input v-model="value" prepend="http://" placeholder="请输入网址" class="mb-10" />
    <c-input v-model="value" append=".com" placeholder="请输入域名" class="mb-10" />
    <c-input v-model="value" prepend="https://" append=".org" placeholder="请输入网址" />
  </div>
</template>

<style></style>
```

:::

## 外观变体

录入组件统一 `variant` 形态。四档：`outlined`（默认）/ `filled`（无边框 + 填充背景）/ `borderless`（无边框无背景）/ `underlined`（仅底部边框）。

:::demo

```vue
<template>
  <div style="margin-bottom: 12px">
    <c-segmented v-model="variant" :options="['outlined', 'filled', 'borderless', 'underlined']" />
  </div>
  <c-input v-model="value" :variant="variant" placeholder="切换 variant 观察样式" style="width: 260px" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
const variant = ref('outlined')
const value = ref('')
</script>
```

:::

## 校验状态

`status='error' | 'warning'` 控制边框 / focus 阴影色。**Form 联动会自动透传**：放进 `<c-form-item>` 里且校验失败时，Input 自动加 `--status-error` 类，无需手写。显式 `status` 优先于 Form 注入。

:::demo

```vue
<template>
  <div style="display: flex; gap: 12px">
    <c-input v-model="v1" status="error" placeholder="error" style="width: 220px" />
    <c-input v-model="v2" status="warning" placeholder="warning" style="width: 220px" />
    <c-input v-model="v3" placeholder="normal" style="width: 220px" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const v1 = ref('')
const v2 = ref('')
const v3 = ref('')
</script>
```

:::

## API

### Props

| 属性名       | 说明                                                                                                                 | 类型                                          | 默认值    |
| ------------ | -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | --------- |
| type         | 输入框类型                                                                                                           | [InputType](#inputtype)                       | `text`    |
| size         | 兼容 `small`、`default`、`large`，分别对应 sm、md、lg                                                                | `xs`、`sm`、`md`、`lg`、`xl`                  | `default` |
| placeholder  | 占位符                                                                                                               | `string`                                      | —         |
| disabled     | 是否为禁用状态                                                                                                       | `boolean`                                     | `false`   |
| readonly     | 是否为只读状态                                                                                                       | `boolean`                                     | `false`   |
| modelValue   | 绑定值（v-model）                                                                                                    | `string`                                      | —         |
| defaultValue | 非受控初值，仅首次挂载使用                                                                                           | `string`                                      | —         |
| clearable    | 是否显示清除按钮                                                                                                     | `boolean`                                     | `false`   |
| showPassword | 密码输入时是否可切换可见性                                                                                           | `boolean`                                     | `false`   |
| prepend      | 前置 addon 文本（也可用同名 `prepend` slot）                                                                         | `string`                                      | `''`      |
| append       | 后置 addon 文本（也可用同名 `append` slot）                                                                          | `string`                                      | `''`      |
| maxLength    | 最大长度（透传原生 `maxlength`）                                                                                     | `number`                                      | —         |
| showCount    | 显示字符计数，配合 `maxLength` 显示 `N / max`；formatter 接 `({ value, count, maxLength })`                          | `boolean \| { formatter?: (info) => string }` | `false`   |
| status       | 校验状态，Form 联动会自动透传                                                                                        | `'' \| 'error' \| 'warning'`                  | `''`      |
| classNames   | 为指定区域添加类名，可用区域为 `root`、`wrapper`、`input`                                                            | `Partial<Record<区域名, string>>`             | —         |
| styles       | 设置与 `classNames` 相同区域的内联样式                                                                               | `Partial<Record<区域名, CSSProperties>>`      | —         |
| ui           | 为指定区域添加类名，可用区域为 `root`、`wrapper`、`input`、`prefix`、`suffix`、`clear`、`count`、`prepend`、`append` | `Partial<Record<区域名, string>>`             | —         |
| unstyled     | 是否移除默认外观                                                                                                     | `boolean`                                     | `false`   |

### Events

| 事件名            | 说明                             | 回调参数        |
| ----------------- | -------------------------------- | --------------- |
| update:modelValue | 绑定值改变时触发（v-model 事件） | `value`         |
| input             | 输入框值改变时触发               | `value`         |
| change            | 输入框值改变并失去焦点时触发     | `value`         |
| focus             | 输入框获得焦点时触发             | `event`         |
| blur              | 输入框失去焦点时触发             | `event`         |
| clear             | 点击清除图标时触发               | —               |
| press-enter       | Enter 键按下时触发               | `KeyboardEvent` |

### Slots

| 插槽名  | 说明             | 作用域参数 |
| ------- | ---------------- | ---------- |
| prepend | 前置 addon 内容  | —          |
| append  | 后置 addon 内容  | —          |
| prefix  | 输入框内左侧前缀 | —          |
| suffix  | 输入框内右侧后缀 | —          |

### Types

#### InputType

```ts
export type InputType = 'text' | 'password'
```

#### InputSize

```ts
export type InputSize = 'large' | 'default' | 'small'
```
