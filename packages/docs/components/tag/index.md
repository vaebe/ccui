# Tag 标签

进行标记和分类的小标签。

## 基本使用

将标签文字放入默认插槽。

:::demo

```vue
<template>
  <c-flex wrap align="center" :gap="8">
    <c-tag>Tag 1</c-tag>
    <c-tag color="primary"> Primary </c-tag>
    <c-tag color="success"> Success </c-tag>
    <c-tag color="warning"> Warning </c-tag>
    <c-tag color="error"> Error </c-tag>
    <c-tag color="processing"> Processing </c-tag>
  </c-flex>
</template>
```

:::

## 多彩标签

使用预设颜色区分不同类别。

:::demo

```vue
<template>
  <div style="display: flex; flex-wrap: wrap; gap: 8px">
    <c-tag color="magenta"> magenta </c-tag>
    <c-tag color="red"> red </c-tag>
    <c-tag color="volcano"> volcano </c-tag>
    <c-tag color="orange"> orange </c-tag>
    <c-tag color="gold"> gold </c-tag>
    <c-tag color="lime"> lime </c-tag>
    <c-tag color="green"> green </c-tag>
    <c-tag color="cyan"> cyan </c-tag>
    <c-tag color="blue"> blue </c-tag>
    <c-tag color="geekblue"> geekblue </c-tag>
    <c-tag color="purple"> purple </c-tag>
  </div>
</template>
```

:::

## 可关闭

设置 `closable` 显示关闭按钮，通过 `close` 监听关闭操作。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const visible = ref(true)
</script>

<template>
  <c-tag v-if="visible" closable @close="visible = false"> 可关闭 </c-tag>
  <c-button v-else size="small" @click="visible = true"> 重置 </c-button>
</template>
```

:::

## 自定义颜色

通过 `color` 指定自定义颜色。

:::demo

```vue
<template>
  <c-flex wrap align="center" :gap="8">
    <c-tag color="#f50"> #f50 </c-tag>
    <c-tag color="#2db7f5"> #2db7f5 </c-tag>
    <c-tag color="#87d068"> #87d068 </c-tag>
  </c-flex>
</template>
```

:::

## API

### Props

| 属性名   | 说明                                                              | 类型                              | 默认值       |
| -------- | ----------------------------------------------------------------- | --------------------------------- | ------------ |
| color    | 颜色：预设色板名 / 状态色 / 任意 hex                              | `string`                          | `'default'`  |
| variant  | 视觉样式：`outlined`、`filled` 或 `solid`                         | `string`                          | `'outlined'` |
| closable | 是否可关闭                                                        | `boolean`                         | `false`      |
| icon     | 图标类名                                                          | `string`                          | —            |
| ui       | 为指定区域添加类名，可用区域为 `root`、`icon`、`content`、`close` | `Partial<Record<区域名, string>>` | —            |
| unstyled | 是否移除默认外观                                                  | `boolean`                         | `false`      |

### Events

| 事件名 | 说明                                                   | 回调参数          |
| ------ | ------------------------------------------------------ | ----------------- |
| close  | 关闭按钮被点击；组件不会自行隐藏，由父组件控制可见状态 | `(e: MouseEvent)` |

### Slots

| 插槽名  | 说明       | 作用域参数 |
| ------- | ---------- | ---------- |
| default | 标签内容   | —          |
| icon    | 自定义图标 | —          |

可关闭标签的关闭控件使用原生按钮，支持键盘聚焦和触发。
