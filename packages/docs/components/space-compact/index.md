# SpaceCompact 紧凑组合

将相邻的输入框或按钮拼接成一组紧凑控件。

## 基本使用

将需要紧密相连的控件放入默认插槽。如果需要保留控件间距，请使用 [Space](../space/)。

:::demo

```vue
<template>
  <c-space-compact>
    <c-input style="width: 240px" placeholder="搜索关键词" />
    <c-button type="primary">搜索</c-button>
  </c-space-compact>
</template>
```

:::

## 多个输入拼接

将相关输入框并排放置，分别设置宽度。

:::demo

```vue
<template>
  <c-space-compact>
    <c-input style="width: 100px" placeholder="国家" />
    <c-input style="width: 140px" placeholder="城市" />
    <c-input style="width: 160px" placeholder="街道" />
    <c-button>提交</c-button>
  </c-space-compact>
</template>
```

:::

## 纵向紧凑

将 `direction` 设为 `vertical`，让控件上下相接。

:::demo

```vue
<template>
  <c-space-compact direction="vertical" style="width: 240px">
    <c-input placeholder="第一行" />
    <c-input placeholder="第二行" />
    <c-input placeholder="第三行" />
  </c-space-compact>
</template>
```

:::

## 填充容器宽度

设置 `block` 让组合占满父容器宽度。

:::demo

```vue
<template>
  <c-space-compact block>
    <c-input placeholder="搜索关键词" />
    <c-button type="primary">搜索</c-button>
  </c-space-compact>
</template>
```

:::

## API

### Props

| 属性名    | 说明                                                            | 类型                              | 默认值         |
| --------- | --------------------------------------------------------------- | --------------------------------- | -------------- |
| direction | 紧凑布局方向                                                    | `'horizontal' \| 'vertical'`      | `'horizontal'` |
| size      | 同时支持 `xs`、`sm`、`md`、`lg`、`xl`，子组件显式设置的尺寸优先 | `'large' \| 'middle' \| 'small'`  | `'middle'`     |
| block     | 撑满父容器宽度                                                  | `boolean`                         | `false`        |
| ui        | 为指定区域添加类名，可用区域为 `root`                           | `Partial<Record<区域名, string>>` | —              |
| unstyled  | 是否移除默认外观                                                | `boolean`                         | `false`        |

### Slots

| 插槽名  | 说明                                  | 作用域参数 |
| ------- | ------------------------------------- | ---------- |
| default | 紧凑组合的子控件（input / button 等） | —          |
