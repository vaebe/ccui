# CheckableTag 可勾选标签

点击标签切换选中状态。使用 CheckableTagGroup 可以管理一组标签。

## 基本使用

`v-model:checked` 受控；点击 / Space / Enter 切换。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const checked = ref(false)
</script>

<template>
  <c-flex wrap align="center" :gap="12">
    <c-checkable-tag v-model:checked="checked">前端</c-checkable-tag>
    <span>当前：{{ checked ? '已选' : '未选' }}</span>
  </c-flex>
</template>
```

:::

## 通过选项创建标签组

`CheckableTagGroup` 配合 `options` 声明式渲染。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const selected = ref(['vue'])
const options = [
  { label: 'Vue', value: 'vue' },
  { label: 'React', value: 'react' },
  { label: 'Svelte', value: 'svelte' },
  { label: 'Solid', value: 'solid', disabled: true },
]
</script>

<template>
  <c-checkable-tag-group v-model="selected" :options="options" />
  <div style="margin-top: 8px">已选：{{ selected.join(', ') || '空' }}</div>
</template>
```

:::

## 通过插槽创建标签组

也可以在默认 slot 里直接放 `<c-checkable-tag :value="...">`，由 group 自动接管勾选状态。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const selected = ref([])
</script>

<template>
  <c-checkable-tag-group v-model="selected">
    <c-checkable-tag value="cn">中国</c-checkable-tag>
    <c-checkable-tag value="us">美国</c-checkable-tag>
    <c-checkable-tag value="jp">日本</c-checkable-tag>
  </c-checkable-tag-group>
</template>
```

:::

## 最大勾选数

`maxCount` 达到上限后未勾选项的 click 被忽略；已勾选项仍可取消。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const selected = ref([])
const options = [
  { label: 'A', value: 'a' },
  { label: 'B', value: 'b' },
  { label: 'C', value: 'c' },
  { label: 'D', value: 'd' },
]
</script>

<template>
  <c-checkable-tag-group v-model="selected" :options="options" :max-count="2" />
  <div style="margin-top: 8px">最多 2 个：{{ selected.join(', ') || '空' }}</div>
</template>
```

:::

## 禁用标签组

给标签组设置 `disabled`，可同时禁用组内的所有标签。

:::demo

```vue
<template>
  <c-checkable-tag-group
    :model-value="['a']"
    :options="[
      { label: 'A', value: 'a' },
      { label: 'B', value: 'b' },
    ]"
    disabled
  />
</template>
```

:::

## 不同尺寸

使用 `size` 调整组件尺寸。

:::demo

```vue
<template>
  <c-flex vertical align="flex-start" :gap="12">
    <c-checkable-tag-group
      size="lg"
      :options="[
        { label: '大', value: '1' },
        { label: '号', value: '2' },
      ]"
    />
    <c-checkable-tag-group
      :options="[
        { label: '默', value: '1' },
        { label: '认', value: '2' },
      ]"
    />
    <c-checkable-tag-group
      size="sm"
      :options="[
        { label: '小', value: '1' },
        { label: '号', value: '2' },
      ]"
    />
  </c-flex>
</template>
```

:::

## API

### CheckableTag Props

| 属性名   | 说明                                        | 类型                              | 默认值  |
| -------- | ------------------------------------------- | --------------------------------- | ------- |
| checked  | 受控勾选状态；group 模式下由 group 注入决定 | `boolean`                         | —       |
| value    | group 模式下匹配 group 的 modelValue        | `string \| number`                | —       |
| disabled | 是否禁用                                    | `boolean`                         | `false` |
| ui       | 为指定区域添加类名，可用区域为 `root`       | `Partial<Record<区域名, string>>` | —       |
| unstyled | 是否移除默认外观                            | `boolean`                         | `false` |

### CheckableTag Events

| 事件名         | 说明                                | 回调参数  |
| -------------- | ----------------------------------- | --------- |
| update:checked | v-model:checked（仅独立使用时触发） | `boolean` |
| change         | 状态切换（仅独立使用时触发）        | `boolean` |

### CheckableTag Slots

| 插槽名  | 说明         | 作用域参数 |
| ------- | ------------ | ---------- |
| default | 标签文本内容 | —          |

### CheckableTagGroup Props

| 属性名     | 说明                                          | 类型                                                                    | 默认值    |
| ---------- | --------------------------------------------- | ----------------------------------------------------------------------- | --------- |
| modelValue | 已勾选值列表（v-model）                       | `(string \| number)[]`                                                  | `[]`      |
| options    | 声明式选项 `{ label, value, disabled? }`      | `CheckableTagOption[]`                                                  | —         |
| disabled   | 是否禁用整个 group                            | `boolean`                                                               | `false`   |
| maxCount   | 最大勾选数量；达上限后未勾选项 click 被忽略   | `number`                                                                | —         |
| size       | 子标签尺寸                                    | `xs` \| `sm` \| `md` \| `lg` \| `xl` \| 'large' \| 'default' \| 'small' | `default` |
| ui         | 为指定区域添加类名，可用区域为 `root`、`item` | `Partial<Record<区域名, string>>`                                       | —         |
| unstyled   | 是否移除默认外观                              | `boolean`                                                               | `false`   |

### CheckableTagGroup Events

| 事件名            | 说明     | 回调参数               |
| ----------------- | -------- | ---------------------- |
| update:modelValue | v-model  | `(string \| number)[]` |
| change            | 选中变化 | `(string \| number)[]` |

### CheckableTagGroup Slots

| 插槽名  | 说明                                                        | 作用域参数 |
| ------- | ----------------------------------------------------------- | ---------- |
| default | 内嵌 `<c-checkable-tag :value="...">` 子标签，由 group 接管 | —          |
