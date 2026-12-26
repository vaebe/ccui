# CcTag 标签

进行标记和分类的小标签。

## 何时使用

- 用于标记事物的属性和维度。
- 进行分类。

## 基本使用

:::demo

```vue
<template>
  <cc-tag>CcTag 1</cc-tag>
  <cc-tag color="primary"> Primary </cc-tag>
  <cc-tag color="success"> Success </cc-tag>
  <cc-tag color="warning"> Warning </cc-tag>
  <cc-tag color="error"> Error </cc-tag>
  <cc-tag color="processing"> Processing </cc-tag>
</template>
```

:::

## 多彩标签

:::demo

```vue
<template>
  <div style="display: flex; flex-wrap: wrap; gap: 8px">
    <cc-tag color="magenta"> magenta </cc-tag>
    <cc-tag color="red"> red </cc-tag>
    <cc-tag color="volcano"> volcano </cc-tag>
    <cc-tag color="orange"> orange </cc-tag>
    <cc-tag color="gold"> gold </cc-tag>
    <cc-tag color="lime"> lime </cc-tag>
    <cc-tag color="green"> green </cc-tag>
    <cc-tag color="cyan"> cyan </cc-tag>
    <cc-tag color="blue"> blue </cc-tag>
    <cc-tag color="geekblue"> geekblue </cc-tag>
    <cc-tag color="purple"> purple </cc-tag>
  </div>
</template>
```

:::

## 可关闭

:::demo

```vue
<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const visible = ref(true)
    return { visible }
  },
})
</script>

<template>
  <cc-tag v-if="visible" closable @close="visible = false"> 可关闭 </cc-tag>
  <cc-button v-else size="small" @click="visible = true"> 重置 </cc-button>
</template>
```

:::

## 自定义颜色

:::demo

```vue
<template>
  <cc-tag color="#f50"> #f50 </cc-tag>
  <cc-tag color="#2db7f5"> #2db7f5 </cc-tag>
  <cc-tag color="#87d068"> #87d068 </cc-tag>
</template>
```

:::

## CcTag 参数

| 参数     | 类型    | 默认值     | 说明                                      |
| -------- | ------- | ---------- | ----------------------------------------- |
| color    | string  | 'default'  | 颜色：预设色板名 / 状态色 / 任意 hex      |
| variant  | string  | 'outlined' | 视觉样式：`outlined`、`filled` 或 `solid` |
| closable | boolean | false      | 是否可关闭                                |
| icon     | string  | --         | 图标类名                                  |

## CcTag 事件

| 事件名 | 参数            | 说明                                                   |
| ------ | --------------- | ------------------------------------------------------ |
| close  | (e: MouseEvent) | 关闭按钮被点击；组件不会自行隐藏，由父组件控制可见状态 |

## CcTag 插槽

| 插槽名  | 说明       |
| ------- | ---------- |
| default | 标签内容   |
| icon    | 自定义图标 |

可关闭标签的关闭控件使用原生按钮，支持键盘聚焦和触发。

## 样式定制

通过 `ui` 添加区域类名，`unstyled` 关闭默认外观。

- `CcTag` 支持 `root`、`icon`、`content`、`close`。
