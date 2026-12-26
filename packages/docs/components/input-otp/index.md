# CcInputOtp 一次性密码

分格的一次性密码 / 验证码输入框，作为独立顶层组件存在（不挂在 CcInput 命名空间下）。

## 何时使用

- 短信验证码 / 邮箱验证码输入。
- 一次性 PIN 码 / 安全码输入。
- 需要自动焦点流转 + 粘贴填充体验。

## 基本使用

默认 6 个 cell，每个 cell 输入一个字符后焦点自动跳到下一格。Backspace 退格、ArrowLeft / ArrowRight 跨格、粘贴会逐格填入。

:::demo

```vue
<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const value = ref('')
    const onChange = (val, info) => {
      console.log('change:', val, 'trigger index:', info.index)
    }
    return { value, onChange }
  },
})
</script>

<template>
  <cc-input-otp v-model="value" @change="onChange" />
</template>
```

:::

## 自定义长度

:::demo

```vue
<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    return {
      v1: ref(''),
      v2: ref(''),
    }
  },
})
</script>

<template>
  <cc-input-otp v-model="v1" :length="4" />
  <cc-input-otp v-model="v2" :length="8" style="margin-top: 12px" />
</template>
```

:::

## 字符遮罩

`mask=true` 用 `•` 显示，`mask="#"` 用自定义字符。emit 的 modelValue 始终是真实字符。

:::demo

```vue
<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const value = ref('1234')
    return { value }
  },
})
</script>

<template>
  <cc-input-otp v-model="value" :length="4" :mask="true" />
  <cc-input-otp v-model="value" :length="4" mask="#" style="margin-top: 12px" />
</template>
```

:::

## 格式化输入

`formatter` 在每个字符写入前调用，常用于强制大写 / 限制只能数字。

:::demo

```vue
<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const v1 = ref('')
    const v2 = ref('')
    const upper = (v) => v.toUpperCase()
    const digit = (v) => (/^[0-9]$/.test(v) ? v : '')
    return { v1, v2, upper, digit }
  },
})
</script>

<template>
  <cc-input-otp v-model="v1" type="text" :length="6" :formatter="upper" />
  <cc-input-otp v-model="v2" :length="6" :formatter="digit" style="margin-top: 12px" />
</template>
```

:::

## 校验状态

:::demo

```vue
<template>
  <cc-input-otp status="error" :length="6" />
  <cc-input-otp status="warning" :length="6" style="margin-top: 12px" />
</template>
```

:::

## 不同尺寸

:::demo

```vue
<template>
  <cc-input-otp size="large" :length="4" />
  <cc-input-otp :length="4" style="margin-top: 12px" />
  <cc-input-otp size="small" :length="4" style="margin-top: 12px" />
</template>
```

:::

## CcInputOtp 参数

| 参数         | 类型                         | 默认      | 说明                                                  |
| ------------ | ---------------------------- | --------- | ----------------------------------------------------- |
| modelValue   | string                       | ''        | 完整字符串（长度 ≤ length），v-model                  |
| defaultValue | string                       | --        | 非受控初值                                            |
| length       | number                       | 6         | 单元格数量；取整并限制在 1–64                         |
| type         | 'number' \| 'text'           | number    | 移动端软键盘类型；字符过滤仍由 formatter 控制         |
| mask         | boolean \| string            | false     | true 用 `•`；string 用任意单字符；仅影响显示          |
| formatter    | (v: string) => string        | --        | 单字符变换器，写入 cell 前调用                        |
| autoFocus    | boolean                      | false     | 挂载时聚焦首格                                        |
| disabled     | boolean                      | false     | 整体禁用                                              |
| readOnly     | boolean                      | false     | 只读；仍可聚焦和选择                                  |
| size         | `xs`、`sm`、`md`、`lg`、`xl` | `default` | 兼容 `small`、`default`、`large`，分别对应 sm、md、lg |
| status       | '' \| 'error' \| 'warning'   | ''        | 校验状态                                              |

## CcInputOtp 事件

| 事件名            | 参数               | 说明                                       |
| ----------------- | ------------------ | ------------------------------------------ |
| update:modelValue | value              | v-model                                    |
| change            | (value, { index }) | 任意格内容变化时触发，index 是触发格序号   |
| complete          | value              | 所有 cell 填满时触发；同一完成值仅触发一次 |
| focus             | event              | 焦点从组件外进入整个 OTP group             |
| blur              | event              | 焦点离开整个 OTP group                     |

## 行为说明

- **自动焦点流转**：在一格输入字符后焦点自动跳到下一格；一次输入多字符（IME / 安卓 / 粘贴）会逐格填入。
- **Backspace**：当前格有值 → 清掉；当前格为空且不在首格 → 回到上一格并清掉。
- **ArrowLeft / ArrowRight**：显式跨格焦点。
- **`autocomplete="one-time-code"`**：首格设置该属性，配合 iOS / Android 系统自动填充短信验证码。
- **移动端键盘**：`type="number"` 使用 `inputmode="numeric"`，`type="text"` 使用文本键盘；字符过滤请使用 `formatter`。
- **焦点事件**：cell 之间移动不会重复触发 `focus` / `blur`；仅进入或离开整个组件时触发。

## 外观定制

`class` 作用于根节点。使用 `ui` 为指定区域添加类名，可用区域有 `root`、`cell`。设置 `unstyled` 可关闭默认外观，保留布局和键盘焦点。

:::demo

```vue
<template>
  <cc-input-otp size="lg" :ui="{ root: 'custom-field' }" style="--ccui-field-radius: 12px" />
</template>
```

:::
