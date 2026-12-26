# CcSkeletonNode 自定义骨架

自定义形状的骨架占位容器，作为独立顶层组件存在（**不通过 Skeleton.Node 静态属性挂载**）。

default slot 内可放任意 VNode（最常见是一个 Icon）；本组件提供动画背景 + 居中布局。

## 基本使用

:::demo

```vue
<template>
  <cc-space>
    <cc-skeleton-node active>
      <svg viewBox="0 0 1024 1024" width="48" height="48" fill="currentColor">
        <path d="M512 64L128 256l384 192 384-192L512 64zM128 768l384 192 384-192V384L512 576 128 384v384z" />
      </svg>
    </cc-skeleton-node>
    <cc-skeleton-node :width="200" :height="200" />
  </cc-space>
</template>
```

:::

## 自定义尺寸

`width` / `height` 接 number（自动加 px）或 CSS 字符串（`'50%'` / `'10rem'`）。

:::demo

```vue
<template>
  <cc-space direction="vertical">
    <cc-skeleton-node width="100%" height="120px" active />
    <cc-skeleton-node :width="240" :height="80" />
  </cc-space>
</template>
```

:::

## CcSkeletonNode 参数

| 参数   | 类型               | 默认      | 说明                       |
| ------ | ------------------ | --------- | -------------------------- |
| active | `boolean`          | `false`   | 是否启用动画               |
| width  | `string \| number` | `'160px'` | 占位宽度；number 自动加 px |
| height | `string \| number` | `'96px'`  | 占位高度；number 自动加 px |

## CcSkeletonNode 插槽

| 插槽名  | 说明                            |
| ------- | ------------------------------- |
| default | 占位内部内容（图标 / VNode 等） |

## 外观定制

`ui` 可为`root` 指定类名。设置 `unstyled` 可关闭默认装饰，保留结构和交互。
