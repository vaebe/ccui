# InputOtp 一次性密码

分格输入验证码或一次性密码。

## 基本使用

默认 6 个 cell，每个 cell 输入一个字符后焦点自动跳到下一格。Backspace 退格、ArrowLeft / ArrowRight 跨格、粘贴会逐格填入。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const value = ref('')
const onChange = (val, info) => {
  console.log('change:', val, 'trigger index:', info.index)
}
</script>

<template>
  <c-input-otp v-model="value" @change="onChange" />
</template>
```

:::

## 自定义长度

使用 `length` 指定验证码位数。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const v1 = ref('')
const v2 = ref('')
</script>

<template>
  <c-flex vertical align="flex-start" :gap="12">
    <c-input-otp v-model="v1" :length="4" />
    <c-input-otp v-model="v2" :length="8" />
  </c-flex>
</template>
```

:::

## 字符遮罩

`mask=true` 用 `•` 显示，`mask="#"` 用自定义字符。emit 的 modelValue 始终是真实字符。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const value = ref('1234')
</script>

<template>
  <c-flex vertical align="flex-start" :gap="12">
    <c-input-otp v-model="value" :length="4" :mask="true" />
    <c-input-otp v-model="value" :length="4" mask="#" />
  </c-flex>
</template>
```

:::

## 格式化输入

`formatter` 在每个字符写入前调用，常用于强制大写 / 限制只能数字。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const v1 = ref('')
const v2 = ref('')
const upper = (v) => v.toUpperCase()
const digit = (v) => (/^[0-9]$/.test(v) ? v : '')
</script>

<template>
  <c-flex vertical align="flex-start" :gap="12">
    <c-input-otp v-model="v1" type="text" :length="6" :formatter="upper" />
    <c-input-otp v-model="v2" :length="6" :formatter="digit" />
  </c-flex>
</template>
```

:::

## 校验状态

使用 `status` 显示警告或错误状态。

:::demo

```vue
<template>
  <c-flex vertical align="flex-start" :gap="12">
    <c-input-otp status="error" :length="6" />
    <c-input-otp status="warning" :length="6" />
  </c-flex>
</template>
```

:::

## 不同尺寸

使用 `size` 调整组件尺寸。

:::demo

```vue
<template>
  <c-flex vertical align="flex-start" :gap="12">
    <c-input-otp size="large" :length="4" />
    <c-input-otp :length="4" />
    <c-input-otp size="small" :length="4" />
  </c-flex>
</template>
```

:::

## 行为说明

- **自动焦点流转**：在一格输入字符后焦点自动跳到下一格；一次输入多字符（IME / 安卓 / 粘贴）会逐格填入。
- **Backspace**：当前格有值 → 清掉；当前格为空且不在首格 → 回到上一格并清掉。
- **ArrowLeft / ArrowRight**：显式跨格焦点。
- **`autocomplete="one-time-code"`**：首格设置该属性，配合 iOS / Android 系统自动填充短信验证码。
- **移动端键盘**：`type="number"` 使用 `inputmode="numeric"`，`type="text"` 使用文本键盘；字符过滤请使用 `formatter`。
- **焦点事件**：cell 之间移动不会重复触发 `focus` / `blur`；仅进入或离开整个组件时触发。

## API

### Props

| 属性名       | 说明                                                  | 类型                              | 默认值    |
| ------------ | ----------------------------------------------------- | --------------------------------- | --------- |
| modelValue   | 完整字符串（长度 ≤ length），v-model                  | `string`                          | `''`      |
| defaultValue | 非受控初值                                            | `string`                          | —         |
| length       | 单元格数量；取整并限制在 1–64                         | `number`                          | `6`       |
| type         | 移动端软键盘类型；字符过滤仍由 formatter 控制         | `'number' \| 'text'`              | `number`  |
| mask         | true 用 `•`；string 用任意单字符；仅影响显示          | `boolean \| string`               | `false`   |
| formatter    | 单字符变换器，写入 cell 前调用                        | `(v: string) => string`           | —         |
| autoFocus    | 挂载时聚焦首格                                        | `boolean`                         | `false`   |
| disabled     | 整体禁用                                              | `boolean`                         | `false`   |
| readOnly     | 只读；仍可聚焦和选择                                  | `boolean`                         | `false`   |
| size         | 兼容 `small`、`default`、`large`，分别对应 sm、md、lg | `xs`、`sm`、`md`、`lg`、`xl`      | `default` |
| status       | 校验状态                                              | `'' \| 'error' \| 'warning'`      | `''`      |
| ui           | 为指定区域添加类名，可用区域为 `root`、`cell`         | `Partial<Record<区域名, string>>` | —         |
| unstyled     | 是否移除默认外观                                      | `boolean`                         | `false`   |

### Events

| 事件名            | 说明                                       | 回调参数             |
| ----------------- | ------------------------------------------ | -------------------- |
| update:modelValue | v-model                                    | `value`              |
| change            | 任意格内容变化时触发，index 是触发格序号   | `(value, { index })` |
| complete          | 所有 cell 填满时触发；同一完成值仅触发一次 | `value`              |
| focus             | 焦点从组件外进入整个 OTP group             | `event`              |
| blur              | 焦点离开整个 OTP group                     | `event`              |
