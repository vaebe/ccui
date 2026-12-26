# Space 间距

设置组件之间的间距。

## 何时使用

- 避免组件紧贴在一起，拉开统一的空间。
- 适合行内元素的水平间距。
- 可以设置各种水平对齐方式。

## 基本使用

:::demo

```vue
<template>
  <cc-space>
    <cc-button>Button</cc-button>
    <cc-tag>Tag</cc-tag>
    <span>Text</span>
  </cc-space>
</template>
```

:::

## 垂直间距

:::demo

```vue
<template>
  <cc-space direction="vertical">
    <cc-button>Button 1</cc-button>
    <cc-button>Button 2</cc-button>
    <cc-button>Button 3</cc-button>
  </cc-space>
</template>
```

:::

## 间距大小

:::demo

```vue
<template>
  <cc-space size="small">
    <cc-button>small</cc-button>
    <cc-button>small</cc-button>
  </cc-space>
  <br /><br />
  <cc-space size="middle">
    <cc-button>middle</cc-button>
    <cc-button>middle</cc-button>
  </cc-space>
  <br /><br />
  <cc-space size="large">
    <cc-button>large</cc-button>
    <cc-button>large</cc-button>
  </cc-space>
  <br /><br />
  <cc-space :size="40">
    <cc-button>40px</cc-button>
    <cc-button>40px</cc-button>
  </cc-space>
</template>
```

:::

## 分隔符

:::demo

```vue
<template>
  <cc-space split="·">
    <a href="#">Link 1</a>
    <a href="#">Link 2</a>
    <a href="#">Link 3</a>
  </cc-space>
</template>
```

:::

## CcSpace 参数

| 参数      | 类型                                                     | 默认值       | 说明                   |
| --------- | -------------------------------------------------------- | ------------ | ---------------------- |
| align     | 'start' / 'end' / 'center' / 'baseline'                  | --           | 对齐方式               |
| direction | 'horizontal' / 'vertical'                                | 'horizontal' | 间距方向               |
| size      | 'small' / 'middle' / 'large' / number / [number, number] | 'small'      | 间距大小               |
| wrap      | boolean                                                  | false        | 自动换行（仅水平方向） |
| split     | string                                                   | --           | 设置拆分               |

## 样式定制

`CcSpace` 支持通过 `class` 或 `ui.root` 设置根节点类名。`unstyled` 保留布局和交互，关闭本组件的默认装饰。 `ui.item` 控制每个子项，`ui.split` 控制分隔符。
