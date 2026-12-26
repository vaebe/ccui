# SkeletonNode 自定义骨架

为图标、图表等内容预留自定义形状的加载占位。

## 基本使用

将占位内容放入默认插槽，用于预览内容加载前的布局。

:::demo

```vue
<template>
  <c-space>
    <c-skeleton-node active>
      <svg viewBox="0 0 1024 1024" width="48" height="48" fill="currentColor">
        <path d="M512 64L128 256l384 192 384-192L512 64zM128 768l384 192 384-192V384L512 576 128 384v384z" />
      </svg>
    </c-skeleton-node>
    <c-skeleton-node :width="200" :height="200" />
  </c-space>
</template>
```

:::

## 自定义尺寸

`width` / `height` 接 number（自动加 px）或 CSS 字符串（`'50%'` / `'10rem'`）。

:::demo

```vue
<template>
  <c-space direction="vertical">
    <c-skeleton-node width="100%" height="120px" active />
    <c-skeleton-node :width="240" :height="80" />
  </c-space>
</template>
```

:::

## API

### Props

| 属性名   | 说明                                  | 类型                              | 默认值    |
| -------- | ------------------------------------- | --------------------------------- | --------- |
| active   | 是否启用动画                          | `boolean`                         | `false`   |
| width    | 占位宽度；number 自动加 px            | `string \| number`                | `'160px'` |
| height   | 占位高度；number 自动加 px            | `string \| number`                | `'96px'`  |
| ui       | 为指定区域添加类名，可用区域为 `root` | `Partial<Record<区域名, string>>` | —         |
| unstyled | 是否移除默认外观                      | `boolean`                         | `false`   |

### Slots

| 插槽名  | 说明                            | 作用域参数 |
| ------- | ------------------------------- | ---------- |
| default | 占位内部内容（图标 / VNode 等） | —          |
