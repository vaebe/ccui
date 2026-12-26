# Divider 分隔线

用水平线或垂直线分隔相邻内容。

## 基本使用

最常见的水平分隔线。

:::demo

```vue
<template>
  <p>第一段：我们终将远行，和过去稚嫩的自己告别。</p>
  <c-divider />
  <p>第二段：保持冷静，继续前行。</p>
</template>
```

:::

## 虚线

`border-style="dashed"` 渲染虚线。

:::demo

```vue
<template>
  <p>实线分隔</p>
  <c-divider />
  <p>虚线分隔</p>
  <c-divider border-style="dashed" />
  <p>结束</p>
</template>
```

:::

## 自定义颜色

`color` 改变分隔线颜色。

:::demo

```vue
<template>
  <p>默认</p>
  <c-divider />
  <p>自定义颜色</p>
  <c-divider color="#7693f5" />
</template>
```

:::

## 带文案

把文案放进默认插槽，分隔线会被中断；用 `content-position` 控制文案位置。

:::demo

```vue
<template>
  <c-divider>居中文案</c-divider>
  <c-divider content-position="left">左侧文案</c-divider>
  <c-divider content-position="right">右侧文案</c-divider>
</template>
```

:::

## 自定义文案样式

`content-color` 改文字颜色，`content-background-color` 改文字底色（在彩色背景上常用）。钉死一个固定浅色底时，记得同时钉死文字色，否则深色模式下文字会变白、落在浅底上不可读。

:::demo

```vue
<template>
  <c-divider content-color="#7693f5">蓝色文字</c-divider>
  <c-divider content-color="#874d00" content-background-color="#fff7e6">米色背景</c-divider>
</template>
```

:::

## 垂直分隔线

`direction="vertical"` 用于行内分隔，常见于操作列。

:::demo

```vue
<template>
  <c-flex wrap align="center" :gap="0">
    <c-button type="text">编辑</c-button>
    <c-divider direction="vertical" />
    <c-button type="text">复制</c-button>
    <c-divider direction="vertical" />
    <c-button type="text" danger>删除</c-button>
  </c-flex>
</template>
```

:::

## 线型动态切换

`border-style` 接收响应式值，可以与开关 / 单选联动，便于业务上「打印模式 / 编辑模式」切换。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const styleMode = ref('solid')
</script>

<template>
  <c-segmented v-model="styleMode" :options="['solid', 'dashed']" style="margin-bottom: 12px" />
  <c-divider :border-style="styleMode">当前线型：{{ styleMode }}</c-divider>
</template>
```

:::

## API

### Props

| 属性名                 | 说明                                          | 类型                              | 默认值       |
| ---------------------- | --------------------------------------------- | --------------------------------- | ------------ |
| color                  | 分隔线颜色                                    | `string`                          | —            |
| direction              | 分隔线方向                                    | `'horizontal' \| 'vertical'`      | `horizontal` |
| borderStyle            | 线型                                          | `'solid' \| 'dashed'`             | `solid`      |
| contentPosition        | 文案位置                                      | `'left' \| 'right' \| 'center'`   | `center`     |
| contentColor           | 文案文字颜色                                  | `string`                          | —            |
| contentBackgroundColor | 文案文字背景色                                | `string`                          | —            |
| ui                     | 为指定区域添加类名，可用区域为 `root`、`text` | `Partial<Record<区域名, string>>` | —            |
| unstyled               | 是否移除默认外观                              | `boolean`                         | `false`      |
