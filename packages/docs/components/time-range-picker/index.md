# TimeRangePicker 时间范围选择

分别选择开始时间和结束时间，支持独立设置两端的可选范围。

## 基本使用

`v-model` 直接绑定 `[start, end]` 数组。任一端为空时元组对应位置是 `null` 或空串（按 `value-format` 决定）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<[string, string] | null>(null)
</script>

<template>
  <c-time-range-picker v-model="value" />
  <p>v-model：{{ value }}</p>
</template>
```

:::

## 自定义格式

`format` 决定输入与展示格式；`valueFormat` 决定 `v-model` 输出形态（string / date / number）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<[string, string] | null>(['09:00', '18:00'])
</script>

<template>
  <c-time-range-picker v-model="value" format="HH:mm" />
</template>
```

:::

## 分别禁用起止值

`disabled` 支持元组 `[boolean, boolean]`，分别锁两端输入。例如「开始可选 / 结束锁定」。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<[string, string] | null>(['09:00:00', '18:00:00'])
</script>

<template>
  <c-time-range-picker v-model="value" :disabled="[false, true]" />
</template>
```

:::

## 允许单端为空

`allowEmpty` 接元组 `[boolean, boolean]`，分别配置「开始可空 / 结束可空」。业务侧常用「开始日期可空 / 结束日期必填」之类的不对称需求。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<[string, string] | null>(null)
</script>

<template>
  <c-time-range-picker v-model="value" :allow-empty="[true, false]" />
</template>
```

:::

## 自定义分隔符

`separator` 默认 `~`，也可以使用文字 `至`。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<[string, string] | null>(null)
</script>

<template>
  <c-flex vertical align="flex-start" :gap="12">
    <c-time-range-picker v-model="value" />
    <c-time-range-picker v-model="value" separator="至" />
  </c-flex>
</template>
```

:::

## API

### Props

| 属性名            | 说明                                                                       | 类型                                                                      | 默认值       |
| ----------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------ |
| modelValue        | 时间范围元组，支持 `v-model`                                               | `[DateValue, DateValue] \| null`                                          | —            |
| format            | 时间格式（dayjs token）；空时按 `use12Hours` 兜底                          | `string`                                                                  | `''`         |
| valueFormat       | `v-model` 输出形态                                                         | `'string' \| 'date' \| 'number'`                                          | `'string'`   |
| use12Hours        | 12 小时制                                                                  | `boolean`                                                                 | `false`      |
| placeholder       | 占位文案；元组分别给两端                                                   | `string \| [string, string]`                                              | —            |
| disabled          | 是否禁用；元组分别锁两端                                                   | `boolean \| [boolean, boolean]`                                           | `false`      |
| allowEmpty        | 是否允许该端为空；元组分别配置                                             | `boolean \| [boolean, boolean]`                                           | `false`      |
| order             | start > end 时自动交换                                                     | `boolean`                                                                 | `true`       |
| separator         | 中间分隔符                                                                 | `string`                                                                  | `~`          |
| size              | 输入框尺寸                                                                 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'small' \| 'default' \| 'large'` | `'default'`  |
| status            | 校验状态                                                                   | `'' \| 'error' \| 'warning' \| 'success' \| 'validating'`                 | `''`         |
| placement         | 浮层方位                                                                   | `'bottomLeft' \| 'bottomRight' \| 'topLeft' \| 'topRight'`                | `bottomLeft` |
| clearable         | 是否显示清除按钮                                                           | `boolean`                                                                 | `true`       |
| clearIcon         | 自定义清除图标，也可使用 `clearIcon` 插槽                                  | `string \| VNode`                                                         | —            |
| suffixIcon        | 自定义后缀图标，也可使用 `suffixIcon` 插槽                                 | `string \| VNode`                                                         | —            |
| popupClassName    | 浮层附加 class                                                             | `string`                                                                  | `''`         |
| popupAppendToBody | 是否将浮层 Teleport 到 body                                                | `boolean`                                                                 | `false`      |
| autoFocus         | 挂载后是否自动聚焦开始时间输入框                                           | `boolean`                                                                 | `false`      |
| inputReadOnly     | 是否将内部输入框设为只读                                                   | `boolean`                                                                 | `true`       |
| showHour          | 是否显示小时列                                                             | `boolean`                                                                 | `true`       |
| showMinute        | 是否显示分钟列                                                             | `boolean`                                                                 | `true`       |
| showSecond        | 是否显示秒列                                                               | `boolean`                                                                 | `true`       |
| hourStep          | 小时步进                                                                   | `number`                                                                  | `1`          |
| minuteStep        | 分钟步进                                                                   | `number`                                                                  | `1`          |
| secondStep        | 秒步进                                                                     | `number`                                                                  | `1`          |
| disabledHours     | 按 which 区分两端的小时禁用                                                | `(which: 'start' \| 'end') => number[]`                                   | —            |
| disabledMinutes   | 按 which + 当前 hour 返回禁用分钟                                          | `(which: 'start' \| 'end', selectedHour: number) => number[]`             | —            |
| disabledSeconds   | 按 which + 时分返回禁用秒                                                  | `(which: 'start' \| 'end', selectedHour, selectedMinute) => number[]`     | —            |
| showNow           | 是否显示“此刻”快捷操作                                                     | `boolean`                                                                 | `true`       |
| showOk            | 是否显示确认按钮                                                           | `boolean`                                                                 | `true`       |
| variant           | 输入框形态                                                                 | `'outlined' \| 'filled' \| 'borderless' \| 'underlined'`                  | `outlined`   |
| classNames        | 根节点语义化 class                                                         | `{ root?: string }`                                                       | —            |
| styles            | 根节点语义化样式                                                           | `{ root?: CSSProperties }`                                                | —            |
| ui                | 为指定区域添加类名，可用区域为 `root`、`input`、`popup`、`clear`、`suffix` | `Partial<Record<区域名, string>>`                                         | —            |
| unstyled          | 是否移除默认外观                                                           | `boolean`                                                                 | `false`      |

### Events

| 事件名            | 说明                               | 回调参数                      |
| ----------------- | ---------------------------------- | ----------------------------- |
| update:modelValue | 任一端变更或清除                   | `(value: [...] \| null)`      |
| change            | 选中或清除时（带格式化字符串元组） | `(value, [startStr, endStr])` |
| open-change       | 任一端面板打开 / 关闭              | `(open: boolean)`             |
| focus             | 任一端输入框获得焦点               | —                             |
| blur              | 任一端输入框失去焦点               | —                             |

### Slots

| 插槽名     | 说明           | 作用域参数 |
| ---------- | -------------- | ---------- |
| clearIcon  | 自定义清除图标 | —          |
| suffixIcon | 自定义后缀图标 | —          |
