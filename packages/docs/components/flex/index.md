# Flex 弹性布局

使用弹性布局控制子元素的排列方向、间距、对齐和换行。

## 基本使用

默认水平方向，`gap` 决定间距（数字按 px，也可用 `small` / `middle` / `large`）。

:::demo

```vue
<template>
  <c-flex :gap="12">
    <c-button>Button 1</c-button>
    <c-button>Button 2</c-button>
    <c-button>Button 3</c-button>
  </c-flex>
</template>
```

:::

## 间距预设

`gap` 接收 `'small'` / `'middle'` / `'large'`，分别对应 8 / 16 / 24px。

:::demo

```vue
<template>
  <p style="color: var(--ccui-color-text-secondary); margin: 0 0 4px">small</p>
  <c-flex gap="small"><c-tag>tag</c-tag><c-tag>tag</c-tag><c-tag>tag</c-tag></c-flex>

  <p style="color: var(--ccui-color-text-secondary); margin: 12px 0 4px">middle</p>
  <c-flex gap="middle"><c-tag>tag</c-tag><c-tag>tag</c-tag><c-tag>tag</c-tag></c-flex>

  <p style="color: var(--ccui-color-text-secondary); margin: 12px 0 4px">large</p>
  <c-flex gap="large"><c-tag>tag</c-tag><c-tag>tag</c-tag><c-tag>tag</c-tag></c-flex>
</template>
```

:::

## 垂直布局

`vertical` 把方向切到列。

:::demo

```vue
<template>
  <c-flex vertical :gap="8" style="width: 200px">
    <c-button>Button 1</c-button>
    <c-button>Button 2</c-button>
    <c-button>Button 3</c-button>
  </c-flex>
</template>
```

:::

## 对齐方式

`justify` 对应 `justify-content`，`align` 对应 `align-items`。

:::demo

```vue
<template>
  <p style="color: var(--ccui-color-text-secondary); margin: 0 0 4px">justify="space-between"（两端对齐）</p>
  <c-flex
    justify="space-between"
    align="center"
    style="background: var(--ccui-surface); padding: 8px; border-radius: 6px"
  >
    <c-tag>左</c-tag>
    <c-button>右</c-button>
  </c-flex>

  <p style="color: var(--ccui-color-text-secondary); margin: 12px 0 4px">justify="space-evenly"（等距）</p>
  <c-flex
    justify="space-evenly"
    align="center"
    style="background: var(--ccui-surface); padding: 8px; border-radius: 6px"
  >
    <c-tag>1</c-tag>
    <c-tag>2</c-tag>
    <c-tag>3</c-tag>
  </c-flex>

  <p style="color: var(--ccui-color-text-secondary); margin: 12px 0 4px">justify="center"（居中）</p>
  <c-flex
    justify="center"
    align="center"
    gap="small"
    style="background: var(--ccui-surface); padding: 8px; border-radius: 6px"
  >
    <c-tag>居中</c-tag>
    <c-button type="primary">操作</c-button>
  </c-flex>
</template>
```

:::

## 自动换行

`wrap` 设为 `true`（或具体的 `wrap` / `wrap-reverse` / `nowrap`）控制超出容器时是否换行。

:::demo

```vue
<template>
  <c-flex wrap gap="small" style="background: var(--ccui-surface); padding: 8px; border-radius: 6px">
    <c-tag v-for="i in 12" :key="i">Tag {{ i }}</c-tag>
  </c-flex>
</template>
```

:::

## 填充剩余空间

子组件包一层 `<c-flex>` 并设置 `flex="1"` 可以让它独占剩余空间。

:::demo

```vue
<template>
  <c-flex gap="middle" style="background: var(--ccui-surface); padding: 8px; border-radius: 6px">
    <c-button>固定</c-button>
    <c-flex
      flex="1"
      justify="center"
      align="center"
      style="background: var(--ccui-color-bg-container); border-radius: 4px; padding: 8px"
    >
      撑开剩余空间
    </c-flex>
    <c-button type="primary">固定</c-button>
  </c-flex>
</template>
```

:::

## 自定义元素

`component` 改变渲染的标签，常用于语义化（`section` / `nav` / `header` 等）。

:::demo

```vue
<template>
  <c-flex component="nav" gap="middle" style="background: var(--ccui-surface); padding: 12px; border-radius: 6px">
    <a href="#" style="color: inherit">首页</a>
    <a href="#" style="color: inherit">文档</a>
    <a href="#" style="color: inherit">关于</a>
  </c-flex>
</template>
```

:::

## 主轴对齐

横轴对齐六种取值的视觉对照。

:::demo

```vue
<script setup lang="ts">
const justifies = ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly']
</script>

<template>
  <c-flex vertical :gap="12">
    <div v-for="j in justifies" :key="j">
      <p style="color: var(--ccui-color-text-secondary); margin: 0 0 4px">justify="{{ j }}"</p>
      <c-flex
        :justify="j"
        align="center"
        style="background: var(--ccui-surface); padding: 8px; border-radius: 6px; min-height: 40px"
      >
        <c-tag>A</c-tag>
        <c-tag>B</c-tag>
        <c-tag>C</c-tag>
      </c-flex>
    </div>
  </c-flex>
</template>
```

:::

## 交叉轴对齐

纵轴对齐五种取值的视觉对照（容器有显式高度时差异最明显）。

:::demo

```vue
<script setup lang="ts">
const aligns = ['flex-start', 'center', 'flex-end', 'baseline', 'stretch']
</script>

<template>
  <c-flex vertical :gap="12">
    <div v-for="a in aligns" :key="a">
      <p style="color: var(--ccui-color-text-secondary); margin: 0 0 4px">align="{{ a }}"</p>
      <c-flex
        :align="a"
        gap="small"
        style="background: var(--ccui-surface); padding: 8px; border-radius: 6px; height: 80px"
      >
        <c-tag style="font-size: 12px">12px</c-tag>
        <c-tag style="font-size: 20px">20px</c-tag>
        <c-tag style="font-size: 14px">14px</c-tag>
      </c-flex>
    </div>
  </c-flex>
</template>
```

:::

## 反向换行

`wrap="wrap-reverse"` 让超出的子项在前一行的上方折回。

:::demo

```vue
<template>
  <c-flex wrap="wrap-reverse" gap="small" style="background: var(--ccui-surface); padding: 8px; border-radius: 6px">
    <c-tag v-for="i in 10" :key="i">Tag {{ i }}</c-tag>
  </c-flex>
</template>
```

:::

## API

### Props

| 属性名    | 说明                                      | 类型                                              | 默认值     |
| --------- | ----------------------------------------- | ------------------------------------------------- | ---------- |
| vertical  | 垂直方向                                  | `boolean`                                         | `false`    |
| wrap      | 是否换行                                  | `boolean \| 'wrap' \| 'nowrap' \| 'wrap-reverse'` | `false`    |
| justify   | 对应 `justify-content`                    | `CSSProperties['justifyContent']`                 | `'normal'` |
| align     | 对应 `align-items`                        | `CSSProperties['alignItems']`                     | `'normal'` |
| flex      | flex 简写（如 `'1'`, `'0 0 auto'`）       | `string`                                          | `'normal'` |
| gap       | 间距：`small` / `middle` / `large` 或数字 | `string \| number`                                | —          |
| component | 渲染的标签                                | `string`                                          | `'div'`    |
| ui        | 为指定区域添加类名，可用区域为 `root`     | `Partial<Record<区域名, string>>`                 | —          |
| unstyled  | 是否移除默认外观                          | `boolean`                                         | `false`    |
