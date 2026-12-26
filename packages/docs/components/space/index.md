# Space 间距

设置组件之间的间距。

## 基本使用

将一组元素放入默认插槽，默认按水平方向排列。

:::demo

```vue
<template>
  <c-space>
    <c-button>按钮</c-button>
    <c-tag>标签</c-tag>
    <span>文本</span>
  </c-space>
</template>
```

:::

## 垂直间距

将 `direction` 设为 `vertical`，让子元素从上到下排列。

:::demo

```vue
<template>
  <c-space direction="vertical">
    <c-button>Button 1</c-button>
    <c-button>Button 2</c-button>
    <c-button>Button 3</c-button>
  </c-space>
</template>
```

:::

## 间距大小

通过 `size` 选择预设间距或指定像素值。

:::demo

```vue
<template>
  <c-flex vertical :gap="12">
    <c-space size="small">
      <c-button>small</c-button>
      <c-button>small</c-button>
    </c-space>
    <c-space size="middle">
      <c-button>middle</c-button>
      <c-button>middle</c-button>
    </c-space>
    <c-space size="large">
      <c-button>large</c-button>
      <c-button>large</c-button>
    </c-space>
    <c-space :size="40">
      <c-button>40px</c-button>
      <c-button>40px</c-button>
    </c-space>
  </c-flex>
</template>
```

:::

## 分隔符

使用 `split` 在相邻元素之间添加分隔符。

:::demo

```vue
<template>
  <c-space split="·">
    <a href="#">Link 1</a>
    <a href="#">Link 2</a>
    <a href="#">Link 3</a>
  </c-space>
</template>
```

:::

## API

### Props

| 属性名    | 说明                                                   | 类型                                                       | 默认值         |
| --------- | ------------------------------------------------------ | ---------------------------------------------------------- | -------------- |
| align     | 对齐方式                                               | `'start' / 'end' / 'center' / 'baseline'`                  | —              |
| direction | 间距方向                                               | `'horizontal' / 'vertical'`                                | `'horizontal'` |
| size      | 间距大小                                               | `'small' / 'middle' / 'large' / number / [number, number]` | `'small'`      |
| wrap      | 自动换行（仅水平方向）                                 | `boolean`                                                  | `false`        |
| split     | 设置拆分                                               | `string`                                                   | —              |
| ui        | 为指定区域添加类名，可用区域为 `root`、`item`、`split` | `Partial<Record<区域名, string>>`                          | —              |
| unstyled  | 是否移除默认外观                                       | `boolean`                                                  | `false`        |
