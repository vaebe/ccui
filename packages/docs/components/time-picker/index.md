# TimePicker 时间选择框

输入时间或从时、分、秒列表中选择时间。选择时间段请使用 [TimeRangePicker](../time-range-picker/)。

## 基本使用

最简单的用法，默认 `format: 'HH:mm:ss'`，`showOk: true`，需要点确定才提交。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <c-time-picker v-model="value" />
</template>
```

:::

## 选中即提交

把 `show-ok` 和 `show-now` 关闭后，点击单元格立即触发 `change` 并关闭面板。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <c-time-picker v-model="value" :show-ok="false" :show-now="false" />
</template>
```

:::

## 自定义格式

`format` 控制输入框展示与字符串解析；`valueFormat` 决定 `v-model` 输出形态。

- `valueFormat="string"`（默认）：按 `format` 输出字符串。
- `valueFormat="date"`：输出原生 `Date` 实例。
- `valueFormat="number"`：输出毫秒时间戳。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const a = ref('')
const b = ref<Date | null>(null)
const c = ref<number | null>(null)
</script>

<template>
  <c-flex vertical align="flex-start" :gap="12">
    <c-time-picker v-model="a" format="HH:mm" :show-second="false" />
    <c-time-picker v-model="b" value-format="date" />
    <c-time-picker v-model="c" value-format="number" />
  </c-flex>
</template>
```

:::

当需要手动录入时，可设置 `:input-read-only="false"`。输入会按 `format` 严格解析；空输入会清除当前值，格式非法、命中禁用规则或不符合步长的值会恢复为当前受控值。

## 步长

`hour-step` / `minute-step` / `second-step` 控制各列步长。常见用法：5 分钟一档、30 秒一档。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <c-time-picker v-model="value" :minute-step="5" :second-step="15" />
</template>
```

:::

## 屏蔽时间

`disabled-hours` / `disabled-minutes` / `disabled-seconds` 返回不可选值的数组。`disabled-minutes` 接收当前选中小时，`disabled-seconds` 接收当前小时与分钟，可以做联动屏蔽（比如 9:00 之前禁选）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')

function disabledHours() {
  return Array.from({ length: 9 }, (_, i) => i)
}

function disabledMinutes(h: number) {
  if (h === 9) return [0, 1, 2, 3, 4]
  return []
}
</script>

<template>
  <c-time-picker v-model="value" :disabled-hours="disabledHours" :disabled-minutes="disabledMinutes" />
</template>
```

:::

## 隐藏某列

只选「时:分」或「时」，关掉对应列即可。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const onlyHourMinute = ref('')
const onlyHour = ref('')
</script>

<template>
  <c-flex vertical align="flex-start" :gap="12">
    <c-time-picker v-model="onlyHourMinute" format="HH:mm" :show-second="false" />
    <c-time-picker v-model="onlyHour" format="HH" :show-minute="false" :show-second="false" />
  </c-flex>
</template>
```

:::

## 不同尺寸

使用 `size` 调整组件尺寸。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <c-flex vertical align="flex-start" :gap="12">
    <c-time-picker v-model="value" size="sm" placeholder="small" />
    <c-time-picker v-model="value" placeholder="default" />
    <c-time-picker v-model="value" size="lg" placeholder="large" />
  </c-flex>
</template>
```

:::

## 表单联动

放进 `c-form-item` 内时，`status` 会自动跟随 `FormItem` 的校验状态。

:::demo

```vue
<script setup lang="ts">
import { reactive, ref } from 'vue'

const form = reactive({ meeting: '' })
const formRef = ref<{ validate: () => Promise<boolean> } | null>(null)
const rules = { meeting: [{ required: true, message: '请选择会议时间' }] }
</script>

<template>
  <c-form ref="formRef" :model="form" :rules="rules" :label-col="{ span: 4 }" :wrapper-col="{ span: 20 }">
    <c-form-item name="meeting" label="会议时间" prop="meeting">
      <c-time-picker v-model="form.meeting" />
    </c-form-item>
    <c-flex justify="flex-end">
      <c-button type="primary" @click="formRef?.validate()">校验</c-button>
    </c-flex>
  </c-form>
</template>
```

:::

## 弹层容器

把面板挂到 `document.body` 或自定义容器，避开 overflow 滚动裁切。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <c-time-picker v-model="value" popup-append-to-body />
</template>
```

:::

## 12 小时制

打开 `use-12-hours` 后，小时列按 `[12, 1, 2, ..., 11]` 排列，并追加 AM / PM 列。未显式传 `format` 时，输入框默认按 `'h:mm:ss a'` 渲染。`disabled-hours` 仍按 24 小时数字配置，组件内部完成映射。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <c-time-picker v-model="value" use-12-hours />
  <p>v-model 值: {{ value }}</p>
</template>
```

:::

## 自动滚动到选中

弹层打开时，每一列会基于 `offsetTop` / `clientHeight` 自动计算 `scrollTop`，将当前选中项滚动到列中央。下例预置 `14:30:45`，展开面板即可看到三列均已对齐到选中行。

打开面板时会定位到选中项，手动滚动后不会自动吸附。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('14:30:45')
</script>

<template>
  <c-time-picker v-model="value" />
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
  <c-time-picker v-model="value" :variant="variant" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
const variant = ref('outlined')
const value = ref('')
</script>
```

:::

## 自定义单元格

`#cell` slot 以 `{ value, type, label, selected, disabled }` 作 scope，可在不打破列布局的前提下追加业务标记（如「营业时段高亮」）。`type` 取值为 `'hour' | 'minute' | 'second' | 'period'`。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('10:30:00')

// 业务：营业时段（9:00 - 18:00）小时加底色
const BIZ_HOURS = new Set([9, 10, 11, 12, 13, 14, 15, 16, 17])
</script>

<template>
  <c-time-picker v-model="value">
    <template #cell="{ value: v, type, label, selected, disabled }">
      <span
        :class="[
          'my-time-cell',
          !selected && !disabled && type === 'hour' && BIZ_HOURS.has(v) ? 'my-time-cell--biz' : '',
        ]"
      >
        {{ label }}
      </span>
    </template>
  </c-time-picker>
</template>

<style scoped>
.my-time-cell--biz {
  color: var(--ccui-primary);
  font-weight: 600;
}
</style>
```

:::

## API

### Props

| 属性名            | 说明                                                                                                       | 类型                                                                      | 默认值                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------- |
| modelValue        | 当前选中时间，支持 `v-model`                                                                               | `string / Date / Dayjs / number / null`                                   | —                       |
| format            | 输入框显示与字符串解析格式（dayjs format token）；为空时按 `use12Hours` 兜底 `'h:mm:ss a'` 或 `'HH:mm:ss'` | `string`                                                                  | `''`                    |
| use12Hours        | 12 小时制：小时列按 `[12, 1, ..., 11]` 排列并追加 AM / PM 列                                               | `boolean`                                                                 | `false`                 |
| valueFormat       | `v-model` 输出形态：按 format 字符串 / Date 实例 / 毫秒时间戳                                              | `'string' \| 'date' \| 'number'`                                          | `'string'`              |
| placeholder       | 占位文案                                                                                                   | `string`                                                                  | `请选择时间`            |
| disabled          | 是否禁用                                                                                                   | `boolean`                                                                 | `false`                 |
| clearable         | 是否显示清除按钮                                                                                           | `boolean`                                                                 | `true`                  |
| size              | 输入框尺寸                                                                                                 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'small' \| 'default' \| 'large'` | `'default'`             |
| status            | 校验状态；置于 `CFormItem` 时自动继承                                                                      | `'' \| 'error' \| 'warning' \| ...`                                       | `''`                    |
| placement         | 浮层方位                                                                                                   | `'bottomLeft' \| 'bottomRight' \| 'topLeft' \| 'topRight'`                | `'bottomLeft'`          |
| popupClassName    | 浮层根元素自定义 class                                                                                     | `string`                                                                  | —                       |
| popupAppendToBody | 是否把浮层 Teleport 到 `document.body`                                                                     | `boolean`                                                                 | `false`                 |
| getPopupContainer | 自定义浮层挂载点，优先级高于 `popupAppendToBody`                                                           | `(trigger: HTMLElement \| null) => HTMLElement \| null`                   | —                       |
| autoFocus         | 挂载后自动 focus 输入框                                                                                    | `boolean`                                                                 | `false`                 |
| inputReadOnly     | 输入框只读                                                                                                 | `boolean`                                                                 | `true`                  |
| transitionName    | 浮层过渡名                                                                                                 | `string`                                                                  | `ccui-time-picker-fade` |
| showHour          | 是否显示小时列                                                                                             | `boolean`                                                                 | `true`                  |
| showMinute        | 是否显示分钟列                                                                                             | `boolean`                                                                 | `true`                  |
| showSecond        | 是否显示秒列                                                                                               | `boolean`                                                                 | `true`                  |
| hourStep          | 小时步长                                                                                                   | `number`                                                                  | `1`                     |
| minuteStep        | 分钟步长                                                                                                   | `number`                                                                  | `1`                     |
| secondStep        | 秒步长                                                                                                     | `number`                                                                  | `1`                     |
| disabledHours     | 不可选小时数组                                                                                             | `() => number[]`                                                          | —                       |
| disabledMinutes   | 不可选分钟（接收当前选中小时联动）                                                                         | `(hour: number) => number[]`                                              | —                       |
| disabledSeconds   | 不可选秒（接收当前小时分钟联动）                                                                           | `(hour: number, minute: number) => number[]`                              | —                       |
| showNow           | 是否显示「此刻」按钮                                                                                       | `boolean`                                                                 | `true`                  |
| showOk            | 是否显示「确定」按钮；`false` 时点击单元格立即提交并关闭                                                   | `boolean`                                                                 | `true`                  |
| nowText           | 「此刻」按钮文案                                                                                           | `string`                                                                  | `此刻`                  |
| okText            | 「确定」按钮文案                                                                                           | `string`                                                                  | `确定`                  |
| ui                | 为指定区域添加类名，可用区域为 `root`、`input`、`popup`、`clear`、`suffix`                                 | `Partial<Record<区域名, string>>`                                         | —                       |
| unstyled          | 是否移除默认外观                                                                                           | `boolean`                                                                 | `false`                 |
| classNames        | 为指定区域添加类名，可用区域为 `root`、`input`、`popup`                                                    | `Partial<Record<区域名, string>>`                                         | —                       |
| styles            | 设置与 `classNames` 相同区域的内联样式                                                                     | `Partial<Record<区域名, CSSProperties>>`                                  | —                       |

### Events

| 事件名            | 说明                               | 回调参数                                    |
| ----------------- | ---------------------------------- | ------------------------------------------- |
| update:modelValue | 提交时间或清除时                   | `(value: string \| Date \| number \| null)` |
| change            | 提交时间或清除时（带格式化字符串） | `(value, timeString: string)`               |
| open-change       | 浮层打开 / 关闭时                  | `(open: boolean)`                           |
| focus             | 输入框聚焦                         | —                                           |
| blur              | 输入框失焦                         | —                                           |

### Slots

| 插槽名     | 说明                                                       | 作用域参数                                                                                                                 |
| ---------- | ---------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| cell       | 自定义时间单元格内容；不传走默认 `label`（两位补零字符串） | `{ value: number; type: 'hour' \| 'minute' \| 'second' \| 'period'; label: string; selected: boolean; disabled: boolean }` |
| clearIcon  | 自定义清除图标                                             | —                                                                                                                          |
| suffixIcon | 自定义时钟图标                                             | —                                                                                                                          |
