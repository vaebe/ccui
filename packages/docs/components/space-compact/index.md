# SpaceCompact 紧凑组合

让多个输入类组件视觉上贴边拼接为一组紧凑控件，作为独立顶层组件存在（**不通过 Space.Compact 静态属性挂载**）。

::: tip 与 `<cc-space>` 的差异

- `<cc-space>` 子项之间留 gap，视觉上是独立组件
- `<cc-space-compact>` 子项之间**贴边合并**：相邻 border 重叠（`margin: -1px`）、圆角合并（中间项 `border-radius: 0`、首尾项分别保留外侧圆角）

适合「Input + 选择器 + 按钮」类组合（搜索框 + 搜索按钮、Input + InputNumber、Select + Input 等）。
:::

## 基本使用

:::demo

```vue
<template>
  <cc-space-compact>
    <cc-input style="width: 240px" placeholder="搜索关键词" />
    <cc-button type="primary">搜索</cc-button>
  </cc-space-compact>
</template>
```

:::

## 多个输入拼接

:::demo

```vue
<template>
  <cc-space-compact>
    <cc-input style="width: 100px" placeholder="国家" />
    <cc-input style="width: 140px" placeholder="城市" />
    <cc-input style="width: 160px" placeholder="街道" />
    <cc-button>提交</cc-button>
  </cc-space-compact>
</template>
```

:::

## 纵向紧凑

:::demo

```vue
<template>
  <cc-space-compact direction="vertical" style="width: 240px">
    <cc-input placeholder="第一行" />
    <cc-input placeholder="第二行" />
    <cc-input placeholder="第三行" />
  </cc-space-compact>
</template>
```

:::

## block 撑满父容器

:::demo

```vue
<template>
  <cc-space-compact block>
    <cc-input placeholder="搜索关键词" />
    <cc-button type="primary">搜索</cc-button>
  </cc-space-compact>
</template>
```

:::

## CcSpaceCompact 参数

| 参数      | 类型                             | 默认           | 说明                                                            |
| --------- | -------------------------------- | -------------- | --------------------------------------------------------------- |
| direction | `'horizontal' \| 'vertical'`     | `'horizontal'` | 紧凑布局方向                                                    |
| size      | `'large' \| 'middle' \| 'small'` | `'middle'`     | 同时支持 `xs`、`sm`、`md`、`lg`、`xl`，子组件显式设置的尺寸优先 |
| block     | `boolean`                        | `false`        | 撑满父容器宽度                                                  |

## CcSpaceCompact 插槽

| 插槽名  | 说明                                  |
| ------- | ------------------------------------- |
| default | 紧凑组合的子控件（input / button 等） |

## 样式定制

`CcSpaceCompact` 支持通过 `class` 或 `ui.root` 设置根节点类名。`unstyled` 保留布局和交互，关闭本组件的默认装饰。
