# InputSearch 搜索框

输入关键词后，按回车或点击搜索按钮发起搜索。

## 基本使用

`enterButton=false`（默认）时右侧仅显示放大镜图标，点击放大镜或按 Enter 触发 `@search`。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const value = ref('')
const onSearch = (val) => {
  console.log('search:', val)
}
</script>

<template>
  <c-input-search v-model="value" placeholder="输入关键字后按 Enter" @search="onSearch" />
</template>
```

:::

## 带搜索按钮

`enterButton=true` 显示放大镜按钮；`enterButton="搜索"` 显示文字按钮。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const v1 = ref('')
const v2 = ref('')
</script>

<template>
  <c-flex vertical :gap="12">
    <c-input-search v-model="v1" :enter-button="true" placeholder="输入关键词" />
    <c-input-search v-model="v2" enter-button="搜索" placeholder="输入关键词" />
  </c-flex>
</template>
```

:::

## 加载状态

`loading=true` 时按钮内的放大镜替换为旋转 loading 图标，按钮 disabled 且不触发 `@search`。

:::demo

```vue
<template>
  <c-flex vertical :gap="12">
    <c-input-search :loading="true" :enter-button="true" placeholder="搜索中" />
    <c-input-search :loading="true" placeholder="搜索中" />
  </c-flex>
</template>
```

:::

## 自定义按钮内容

`enter-button` slot 完全自定义按钮内容（优先级高于 prop）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const value = ref('')
</script>

<template>
  <c-input-search v-model="value" placeholder="自定义按钮内容">
    <template #enter-button>
      <span><c-icon name="Search" :size="16" /> 立即搜索</span>
    </template>
  </c-input-search>
</template>
```

:::

## 清空时搜索

`clearable` 开启后，清除会同时 emit `@search('')`。

清除按钮支持 Enter/Space，并会在清除后把焦点归还输入框。中文等输入法组合期间不会提交中间值，也不会因为组合确认键误触发搜索。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const value = ref('内容')
</script>

<template>
  <c-input-search v-model="value" clearable enter-button="搜索" />
</template>
```

:::

## API

### Props

| 属性名       | 说明                                                                                             | 类型                                     | 默认值    |
| ------------ | ------------------------------------------------------------------------------------------------ | ---------------------------------------- | --------- |
| modelValue   | 绑定值（v-model）                                                                                | `string`                                 | —         |
| defaultValue | 非受控初值                                                                                       | `string`                                 | —         |
| placeholder  | 占位符                                                                                           | `string`                                 | —         |
| enterButton  | 搜索按钮：false 仅 suffix 放大镜；true 默认图标按钮；string 文字按钮；VNode 自定义               | `boolean \| string \| VNode`             | `false`   |
| loading      | 搜索中状态，搜索入口暂停；清除仍更新值但不会触发 search                                          | `boolean`                                | `false`   |
| size         | 兼容 `small`、`default`、`large`，分别对应 sm、md、lg                                            | `xs`、`sm`、`md`、`lg`、`xl`             | `default` |
| disabled     | 整体禁用                                                                                         | `boolean`                                | `false`   |
| readonly     | 只读                                                                                             | `boolean`                                | `false`   |
| clearable    | 清除按钮，清除时同步 emit @search('')                                                            | `boolean`                                | `false`   |
| maxLength    | 最大长度                                                                                         | `number`                                 | —         |
| status       | 校验状态                                                                                         | `'' \| 'error' \| 'warning'`             | `''`      |
| classNames   | 为指定区域添加类名，可用区域为 `root`、`wrapper`、`input`                                        | `Partial<Record<区域名, string>>`        | —         |
| styles       | 设置与 `classNames` 相同区域的内联样式                                                           | `Partial<Record<区域名, CSSProperties>>` | —         |
| ui           | 为指定区域添加类名，可用区域为 `root`、`wrapper`、`input`、`prefix`、`suffix`、`clear`、`button` | `Partial<Record<区域名, string>>`        | —         |
| unstyled     | 是否移除默认外观                                                                                 | `boolean`                                | `false`   |

原生输入属性（例如 `name`、`autocomplete`、`aria-label`）会透传到内部 `input`；外部 `class` 和 `style` 仍作用于组件根节点。位于 FormItem 内时，组件会继承校验状态及错误描述，并在值变化和组件失焦时触发对应校验。

> 兼容说明：`showPassword`、`prepend`、`append`、`showCount`、`variant` 曾随 Input props 一并暴露，因此当前仍保留类型和运行时识别，避免升级破坏；InputSearch 不实现这些效果，现已弃用，请勿在新代码中使用。

### Events

| 事件名            | 说明                                                                                    | 回调参数          |
| ----------------- | --------------------------------------------------------------------------------------- | ----------------- |
| search            | 点击 enterButton / 点击 suffix 放大镜 / Enter / clear 都触发；disabled/loading 时不触发 | `(value, event?)` |
| press-enter       | Enter 时触发（与 search 共存）                                                          | `event`           |
| update:modelValue | v-model                                                                                 | `value`           |
| input             | 输入时触发                                                                              | `value`           |
| change            | 失焦时触发                                                                              | `value`           |
| focus             | 获得焦点                                                                                | `event`           |
| blur              | 失去焦点                                                                                | `event`           |
| clear             | 点击清除按钮                                                                            | —                 |

### Slots

| 插槽名       | 说明                                       | 作用域参数 |
| ------------ | ------------------------------------------ | ---------- |
| enter-button | 完全自定义按钮内容，优先级高于 enterButton | —          |
| prefix       | 输入框左侧前缀                             | —          |
| suffix       | 输入框右侧后缀（与放大镜共存）             | —          |
