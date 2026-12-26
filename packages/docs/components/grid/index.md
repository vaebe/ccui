# Grid 栅格

一行分为 24 格。用 `c-row` 创建行，用 `c-col` 的 `span` 指定每列占几格。

## 基本使用

每列占 6 格，四列刚好填满一行。`gutter` 设为 16，列与列之间就会留出 16px。

:::demo

```vue
<template>
  <c-row :gutter="16">
    <c-col v-for="i in 4" :key="i" :span="6">
      <div class="g-block">6</div>
    </c-col>
  </c-row>
</template>

<style>
.g-block {
  display: grid;
  place-items: center;
  box-sizing: border-box;
  min-height: 44px;
  padding: 8px 4px;
  border-radius: var(--ccui-radius-control);
  background: var(--ccui-selected);
  color: var(--ccui-primary);
  font-size: var(--ccui-font);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  text-align: center;
}
.g-block-strong {
  background: var(--ccui-primary);
  color: var(--ccui-on-primary);
}
.g-block-muted {
  background: var(--ccui-surface);
  color: var(--ccui-text-secondary);
}
</style>
```

:::

## 不等分

左列占 16 格，右列占 8 格，宽度比为 2∶1。两列合计不足 24 格时，剩余空间留空。

:::demo

```vue
<template>
  <c-row :gutter="16">
    <c-col :span="16"><div class="g-block g-block-strong">16</div></c-col>
    <c-col :span="8"><div class="g-block">8</div></c-col>
  </c-row>
</template>
```

:::

## 偏移与对齐

`offset` 让列前置留白；`justify` / `align` 控制行内对齐方式。

:::demo

```vue
<template>
  <c-row :gutter="16" justify="center" align="middle">
    <c-col :span="8"><div class="g-block" style="min-height: 64px">8</div></c-col>
    <c-col :span="8" :offset="4"><div class="g-block">偏移 4 格</div></c-col>
  </c-row>
</template>
```

:::

## 响应式列数

缩放浏览器窗口，观察每行的列数。默认每行 1 列，从 `sm`、`md`、`lg` 开始分别显示 2、3、4 列。

:::demo

```vue
<template>
  <c-row :gutter="[16, 12]">
    <c-col v-for="i in 4" :key="i" :xs="24" :sm="12" :md="8" :lg="6">
      <div class="g-block">第 {{ i }} 列</div>
    </c-col>
  </c-row>
</template>
```

:::

## 水平与垂直间距

`:gutter="[24, 12]"` 表示水平间距 24px、垂直间距 12px。也可以传入断点对象，按窗口宽度调整水平间距。

:::demo

```vue
<template>
  <c-row :gutter="[24, 12]">
    <c-col v-for="i in 6" :key="i" :span="8">
      <div class="g-block">8</div>
    </c-col>
  </c-row>
</template>
```

:::

## 列排序

`order` 越小，列越靠前。下面将第 1 到第 4 列倒序排列，源码顺序保持不变。

:::demo

```vue
<template>
  <c-row :gutter="16">
    <c-col :span="6" :order="4"><div class="g-block">第 1 列</div></c-col>
    <c-col :span="6" :order="3"><div class="g-block">第 2 列</div></c-col>
    <c-col :span="6" :order="2"><div class="g-block">第 3 列</div></c-col>
    <c-col :span="6" :order="1"><div class="g-block">第 4 列</div></c-col>
  </c-row>
</template>
```

:::

## 弹性宽度

`flex` 可以指定固定宽度，也可以让中间列自动占满剩余空间。

:::demo

```vue
<template>
  <c-row :gutter="16">
    <c-col flex="0 0 120px"><div class="g-block">120px</div></c-col>
    <c-col flex="auto"><div class="g-block">auto</div></c-col>
    <c-col flex="0 0 80px"><div class="g-block">80px</div></c-col>
  </c-row>
</template>
```

:::

## 列偏移

`push` 把列向右推，`pull` 把列向左拉。常用「侧栏代码先写 / 视觉右置」之类的反转布局。

:::demo

```vue
<template>
  <c-row :gutter="16">
    <c-col :span="6" :push="18"><div class="g-block g-block-strong">侧栏</div></c-col>
    <c-col :span="18" :pull="6"><div class="g-block">正文</div></c-col>
  </c-row>
</template>
```

:::

## 嵌套行

外层按 8 格和 16 格分栏。右侧再分成两行，每一行都重新按 24 格计算。

:::demo

```vue
<template>
  <c-row :gutter="16" align="stretch">
    <c-col :span="8"><div class="g-block g-block-strong" style="height: 100%">外层 8</div></c-col>
    <c-col :span="16">
      <c-row :gutter="[8, 8]">
        <c-col :span="12"><div class="g-block">内层 12</div></c-col>
        <c-col :span="12"><div class="g-block">内层 12</div></c-col>
        <c-col :span="24"><div class="g-block g-block-muted">内层 24</div></c-col>
      </c-row>
    </c-col>
  </c-row>
</template>
```

:::

## 关闭换行

设置 `:wrap="false"` 后所有列保持在一行。这里每列固定为 200px，可横向滚动查看。

:::demo

```vue
<template>
  <div style="overflow-x: auto; padding: 0 6px 4px">
    <c-row :gutter="12" :wrap="false">
      <c-col v-for="i in 8" :key="i" flex="0 0 200px">
        <div class="g-block">卡片 {{ i }}</div>
      </c-col>
    </c-row>
  </div>
</template>
```

:::

## 响应式对象配置

每个断点都可以单独配置 `span`、`offset` 和 `order`。从 `lg` 开始，B 排在最前，A 左侧空出 3 格。

:::demo

```vue
<template>
  <c-row :gutter="[16, 12]">
    <c-col :xs="{ span: 24 }" :md="{ span: 8, offset: 0 }" :lg="{ span: 6, offset: 3, order: 2 }">
      <div class="g-block">A</div>
    </c-col>
    <c-col :xs="{ span: 24 }" :md="{ span: 8 }" :lg="{ span: 6, order: 1 }">
      <div class="g-block g-block-strong">B</div>
    </c-col>
    <c-col :xs="{ span: 24 }" :md="{ span: 8 }" :lg="{ span: 6, order: 3 }">
      <div class="g-block g-block-muted">C</div>
    </c-col>
  </c-row>
</template>
```

:::

## 断点

| 断点 | 触发宽度（px） |
| ---- | -------------- |
| xs   | 0              |
| sm   | 576            |
| md   | 768            |
| lg   | 992            |
| xl   | 1200           |
| xxl  | 1600           |

## API

### Row Props

| 属性名   | 说明                                  | 类型                                                                                  | 默认值    |
| -------- | ------------------------------------- | ------------------------------------------------------------------------------------- | --------- |
| justify  | 水平对齐                              | `'start' \| 'end' \| 'center' \| 'space-around' \| 'space-between' \| 'space-evenly'` | `'start'` |
| align    | 垂直对齐                              | `'top' \| 'middle' \| 'bottom' \| 'stretch'`                                          | `'top'`   |
| gutter   | 栅格间距                              | `number \| [number, number] \| Record<Breakpoint, number>`                            | `0`       |
| wrap     | 自动换行                              | `boolean`                                                                             | `true`    |
| ui       | 为指定区域添加类名，可用区域为 `root` | `Partial<Record<区域名, string>>`                                                     | —         |
| unstyled | 是否移除默认外观                      | `boolean`                                                                             | `false`   |

### Col Props

| 属性名             | 说明                                  | 类型                                            | 默认值  |
| ------------------ | ------------------------------------- | ----------------------------------------------- | ------- |
| span               | 占据的栅格数 0–24                     | `number`                                        | —       |
| order              | 排序                                  | `number`                                        | —       |
| offset             | 左偏移                                | `number`                                        | —       |
| push               | 向右推                                | `number`                                        | —       |
| pull               | 向左拉                                | `number`                                        | —       |
| flex               | flex 简写（脱离栅格按 flex 分配）     | `number \| string`                              | —       |
| xs/sm/md/lg/xl/xxl | 响应式配置                            | `number \| { span, offset, order, push, pull }` | —       |
| ui                 | 为指定区域添加类名，可用区域为 `root` | `Partial<Record<区域名, string>>`               | —       |
| unstyled           | 是否移除默认外观                      | `boolean`                                       | `false` |
