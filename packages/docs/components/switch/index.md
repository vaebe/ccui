# Switch 开关

在开启和关闭两种状态之间切换。

## 基本使用

最简形式，绑 `v-model`。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const v = ref(true)
</script>

<template>
  <c-flex wrap align="center" :gap="12">
    <c-switch v-model="v" />
    <span>{{ v }}</span>
  </c-flex>
</template>
```

:::

## 内嵌文字

`checked-children` / `unchecked-children` 在开关内部显示文字。

:::demo

```vue
<template>
  <c-space wrap>
    <c-switch checked-children="开" unchecked-children="关" :model-value="true" />
    <c-switch checked-children="ON" unchecked-children="OFF" :model-value="false" />
  </c-space>
</template>
```

:::

## 不同尺寸

使用 `size` 调整组件尺寸。

:::demo

```vue
<template>
  <c-space wrap>
    <c-switch :model-value="true" />
    <c-switch size="sm" :model-value="true" />
  </c-space>
</template>
```

:::

## 禁用和加载状态

使用 `disabled` 禁止切换，使用 `loading` 表示正在处理。

:::demo

```vue
<template>
  <c-space wrap>
    <c-switch disabled :model-value="false" />
    <c-switch disabled :model-value="true" />
    <c-switch loading :model-value="true" />
    <c-switch loading :model-value="false" />
  </c-space>
</template>
```

:::

## 自定义开关值

`checkedValue` / `uncheckedValue` 改变开关绑定值，常用于 `'on' / 'off'`、`1 / 0` 这类二元枚举。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const status = ref('on')
</script>

<template>
  <c-flex wrap align="center" :gap="12">
    <c-switch v-model="status" checked-value="on" unchecked-value="off" />
    <span>当前状态：{{ status }}</span>
  </c-flex>
</template>
```

:::

## 监听数值变化

`change` 在状态改变时触发，回调里可发请求、做联动等。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const enabled = ref(false)
const log = ref<string[]>([])

function onChange(val: boolean) {
  log.value.unshift(`${new Date().toLocaleTimeString()}：切到 ${val ? '开' : '关'}`)
  if (log.value.length > 5) log.value.length = 5
}
</script>

<template>
  <c-switch v-model="enabled" @change="onChange" />
  <ul style="margin-top: 12px; color: var(--ccui-text-secondary); font-size: 12px">
    <li v-for="(item, i) in log" :key="i">{{ item }}</li>
  </ul>
</template>
```

:::

## API

### Props

| 属性名            | 说明                                                                | 类型                                                                       | 默认值      |
| ----------------- | ------------------------------------------------------------------- | -------------------------------------------------------------------------- | ----------- |
| modelValue        | v-model 绑定值                                                      | `boolean \| string \| number`                                              | `false`     |
| checkedValue      | 选中时的值                                                          | `boolean \| string \| number`                                              | `true`      |
| uncheckedValue    | 未选中时的值                                                        | `boolean \| string \| number`                                              | `false`     |
| disabled          | 禁用                                                                | `boolean`                                                                  | `false`     |
| loading           | 加载状态                                                            | `boolean`                                                                  | `false`     |
| beforeChange      | 切换前守卫，返回或解析为 `true` 时提交                              | `(value) => boolean \| Promise<boolean>`                                   | `--`        |
| size              | 大小，`medium` 与 `default` 等价                                    | `xs` \| `sm` \| `md` \| `lg` \| `xl` \| `'default' \| 'medium' \| 'small'` | `'default'` |
| checkedChildren   | 选中时显示的内容                                                    | `string`                                                                   | `--`        |
| uncheckedChildren | 未选中时显示的内容                                                  | `string`                                                                   | `--`        |
| autofocus         | 自动聚焦                                                            | `boolean`                                                                  | `false`     |
| ui                | 为指定区域添加类名，可用区域为 `root`、`inner`、`handle`、`loading` | `Partial<Record<区域名, string>>`                                          | —           |
| unstyled          | 是否移除默认外观                                                    | `boolean`                                                                  | `false`     |

### Events

| 事件名 | 说明               | 回调参数                 |
| ------ | ------------------ | ------------------------ |
| change | 状态改变时触发     | `(value, e: MouseEvent)` |
| click  | 点击切换成功时触发 | `(e: MouseEvent)`        |
| blur   | 失去焦点时触发     | `(e: FocusEvent)`        |

`beforeChange` 等待期间 Switch 保持不可切换；守卫抛错、Promise rejection 或返回 `false` 时不触发更新事件。
