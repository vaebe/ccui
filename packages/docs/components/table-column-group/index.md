# TableColumnGroup 表格列分组

在 Table 中将多列归入同一个表头，形成多级表头。

## 基本使用

将相关的列放在同一个分组中，使用 `title` 设置分组标题。分组内只放置 [TableColumn](../table-column/)，不支持嵌套分组。

:::demo

```vue
<script setup lang="ts">
const data = [
  { key: '1', firstName: '张', lastName: '三', age: 28, role: 'admin' },
  { key: '2', firstName: '李', lastName: '四', age: 32, role: 'user' },
  { key: '3', firstName: '王', lastName: '五', age: 24, role: 'user' },
]
</script>

<template>
  <c-table :data-source="data">
    <c-table-column-group title="姓名">
      <c-table-column title="姓" data-index="firstName" column-key="firstName" />
      <c-table-column title="名" data-index="lastName" column-key="lastName" />
    </c-table-column-group>
    <c-table-column title="年龄" data-index="age" column-key="age" />
    <c-table-column title="角色" data-index="role" column-key="role" />
  </c-table>
</template>
```

:::

## 多组并存

同一表格可以并排放置多个列分组。

:::demo

```vue
<script setup lang="ts">
const data = [
  { key: '1', firstName: '张', lastName: '三', q1: 100, q2: 120 },
  { key: '2', firstName: '李', lastName: '四', q1: 90, q2: 110 },
]
</script>

<template>
  <c-table :data-source="data">
    <c-table-column-group title="姓名">
      <c-table-column title="姓" data-index="firstName" column-key="firstName" />
      <c-table-column title="名" data-index="lastName" column-key="lastName" />
    </c-table-column-group>
    <c-table-column-group title="销售额">
      <c-table-column title="Q1" data-index="q1" column-key="q1" />
      <c-table-column title="Q2" data-index="q2" column-key="q2" />
    </c-table-column-group>
  </c-table>
</template>
```

:::

## 组外独立列与组并存

非分组的顶层列自动 `rowspan=2` 跨双行。

:::demo

```vue
<script setup lang="ts">
const data = [
  { key: '1', name: '张三', q1: 100, q2: 120 },
  { key: '2', name: '李四', q1: 90, q2: 110 },
]
</script>

<template>
  <c-table :data-source="data">
    <c-table-column title="姓名" data-index="name" column-key="name" />
    <c-table-column-group title="销售额">
      <c-table-column title="Q1" data-index="q1" column-key="q1" />
      <c-table-column title="Q2" data-index="q2" column-key="q2" />
    </c-table-column-group>
  </c-table>
</template>
```

:::

## API

### Props

| 属性名       | 说明                                                                   | 类型                               | 默认值 |
| ------------ | ---------------------------------------------------------------------- | ---------------------------------- | ------ |
| title        | 组标题，渲染在 thead 顶部行                                            | `string`                           | `''`   |
| align        | 组标题对齐                                                             | `'left' \| 'center' \| 'right'`    | —      |
| fixed        | 组固定方向（实际固定行为以子列为准）                                   | `'left' \| 'right'`                | —      |
| onHeaderCell | 组标题单元格 props 工厂；应用 `class` / `style`，跨度由 Group 自动计算 | `(column) => TableCellRenderProps` | —      |

### Slots

| 插槽名  | 说明                         | 作用域参数 |
| ------- | ---------------------------- | ---------- |
| default | 子 `<c-table-column>` 列声明 | —          |
