# CcRadio 单选框

在多个备选项中选中一个。

## 何时使用

- 在一组备选项中选中单一选项。
- 与 `<cc-radio-group>` 搭配，在多个 CcRadio 之间形成互斥关系。

## 基本使用

将 `v-model` 与每个 `<cc-radio>` 的 `label` 比对决定选中状态；值可以是字符串、数字或布尔值。

:::demo

```vue
<script setup>
import { ref } from 'vue'

const value = ref('apple')
</script>

<template>
  <cc-radio v-model="value" label="apple">苹果</cc-radio>
  <cc-radio v-model="value" label="banana">香蕉</cc-radio>
  <cc-radio v-model="value" label="orange">橙子</cc-radio>
  <p style="margin-top: 8px; color: var(--ccui-color-text-secondary)">当前：{{ value }}</p>
</template>
```

:::

## 禁用

`disabled` 让单项不可选；常用于"权限不足 / 暂不开放"。

:::demo

```vue
<script setup>
import { ref } from 'vue'

const value = ref('a')
</script>

<template>
  <cc-radio v-model="value" label="a">可选 A</cc-radio>
  <cc-radio v-model="value" label="b" disabled>禁用 B</cc-radio>
  <cc-radio v-model="value" label="c">可选 C</cc-radio>
</template>
```

:::

## 单选框组

`<cc-radio-group>` 把一组 CcRadio 收纳到统一的 `v-model` 下，免去给每个 CcRadio 单独绑值。

:::demo

```vue
<script setup>
import { ref } from 'vue'

const city = ref('shanghai')
</script>

<template>
  <cc-radio-group v-model="city">
    <cc-radio label="beijing">北京</cc-radio>
    <cc-radio label="shanghai">上海</cc-radio>
    <cc-radio label="guangzhou">广州</cc-radio>
    <cc-radio label="shenzhen">深圳</cc-radio>
  </cc-radio-group>
  <p style="margin-top: 8px; color: var(--ccui-color-text-secondary)">已选：{{ city }}</p>
</template>
```

:::

## 排列方向

`direction` 切换纵向（默认）/ 横向。

:::demo

```vue
<script setup>
import { ref } from 'vue'

const a = ref('1')
const b = ref('1')
</script>

<template>
  <p style="color: var(--ccui-color-text-secondary); margin: 0 0 4px">column（默认）</p>
  <cc-radio-group v-model="a" direction="column">
    <cc-radio label="1">选项 1</cc-radio>
    <cc-radio label="2">选项 2</cc-radio>
    <cc-radio label="3">选项 3</cc-radio>
  </cc-radio-group>

  <p style="color: var(--ccui-color-text-secondary); margin: 16px 0 4px">row</p>
  <cc-radio-group v-model="b" direction="row">
    <cc-radio label="1">选项 1</cc-radio>
    <cc-radio label="2">选项 2</cc-radio>
    <cc-radio label="3">选项 3</cc-radio>
  </cc-radio-group>
</template>
```

:::

## 整组禁用

在 `<cc-radio-group>` 上加 `disabled` 一次性禁用整组。

:::demo

```vue
<script setup>
import { ref } from 'vue'

const v = ref('1')
</script>

<template>
  <cc-radio-group v-model="v" disabled direction="row">
    <cc-radio label="1">已选不可改</cc-radio>
    <cc-radio label="2">禁用</cc-radio>
    <cc-radio label="3">禁用</cc-radio>
  </cc-radio-group>
</template>
```

:::

## 切换前钩子

`before-change` 返回 `false` / `Promise<false>` 时阻止本次切换，常用于"二次确认"或"先做异步校验"。

:::demo

```vue
<script setup>
import { ref } from 'vue'

const v = ref('safe')
const log = ref('（无）')

function beforeChange(val) {
  log.value = `尝试切换到 "${val}"`
  if (val === 'danger') {
    log.value += ' → 已被钩子阻止'
    return false
  }
  return true
}
</script>

<template>
  <cc-radio-group v-model="v" :before-change="beforeChange" direction="row">
    <cc-radio label="safe">安全</cc-radio>
    <cc-radio label="warn">注意</cc-radio>
    <cc-radio label="danger">危险（被禁）</cc-radio>
  </cc-radio-group>
  <p style="margin-top: 8px; color: var(--ccui-color-text-secondary)">日志：{{ log }}</p>
</template>
```

:::

## 监听 change

`change` 事件返回新值，用于联动其他状态。

:::demo

```vue
<script setup>
import { ref } from 'vue'

const v = ref('s')
const lastChange = ref('（无）')

function onChange(val) {
  lastChange.value = val
}
</script>

<template>
  <cc-radio-group v-model="v" direction="row" @change="onChange">
    <cc-radio label="s">小</cc-radio>
    <cc-radio label="m">中</cc-radio>
    <cc-radio label="l">大</cc-radio>
  </cc-radio-group>
  <p style="margin-top: 8px; color: var(--ccui-color-text-secondary)">最近 change：{{ lastChange }}</p>
</template>
```

:::

## 键盘与表单

CcRadioGroup 会为组内原生 radio 使用同一个 `name`：Tab 进入当前选中项后，可使用方向键切换选项，并用 Space 选择。向 CcRadioGroup 传入 `name` 后，选中值会以该字段名随原生表单提交；未传入时组件会自动生成分组名，需要读取原生 `FormData` 时建议显式传入稳定名称。

## API

### CcRadio Props

| 参数         | 类型                          | 默认值  | 说明                                                     |
| ------------ | ----------------------------- | ------- | -------------------------------------------------------- |
| modelValue   | `string \| number \| boolean` | —       | 绑定值（与 `label` 比较决定是否选中），支持 `v-model`    |
| label        | `string \| number \| boolean` | `''`    | 本项的值                                                 |
| name         | string                        | `''`    | 独立使用时的原生 `name`；组内使用 CcRadioGroup 的 `name` |
| disabled     | boolean                       | `false` | 是否禁用                                                 |
| beforeChange | `BeforeChangeType`            | —       | 切换前的钩子，返回 `false` 或拒绝 Promise 时阻止切换     |

### CcRadio Events

| 事件   | 回调签名                                       | 说明         |
| ------ | ---------------------------------------------- | ------------ |
| change | `(value: string \| number \| boolean) => void` | 值改变时触发 |

### CcRadioGroup Props

| 参数         | 类型                          | 默认值     | 说明                                    |
| ------------ | ----------------------------- | ---------- | --------------------------------------- |
| modelValue   | `string \| number \| boolean` | —          | 被选中的值，支持 `v-model`              |
| name         | string                        | `''`       | 组内原生 radio 的 `name`，用于表单提交  |
| disabled     | boolean                       | `false`    | 整组禁用                                |
| direction    | `DirectionType`               | `'column'` | 排列方向（`row` / `column`）            |
| beforeChange | `BeforeChangeType`            | —          | 切换前的钩子，返回 `false` 或拒绝时阻止 |

### CcRadioGroup Events

| 事件   | 回调签名                                       | 说明         |
| ------ | ---------------------------------------------- | ------------ |
| change | `(value: string \| number \| boolean) => void` | 值改变时触发 |

### Slots

| 名称    | 说明           |
| ------- | -------------- |
| default | 单选框右侧文本 |

### 类型定义

```ts
type RadioValue = string | number | boolean
type BeforeChangeType = (value: RadioValue) => boolean | Promise<boolean>
type DirectionType = 'row' | 'column'
```

## 键盘与样式定制

同组单选框共享原生名称。聚焦后用方向键切换，自动跳过禁用项。

单项支持 `ui.root`、`ui.input` 和 `ui.icon`。组支持 `ui.root` 和 `ui.item`，后者作用于每个子项。可用 `--ccui-choice-accent` 修改选中颜色。

`size` 支持 `xs`、`sm`、`md`、`lg` 和 `xl`，默认使用中号。根节点可直接传 `class`。设置 `unstyled` 可关闭默认配色和装饰，保留布局、交互和键盘焦点。
