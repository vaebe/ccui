# TableSummary 表格汇总

在表格底部展示合计、平均值等汇总信息。

## 基本使用

把汇总内容放在表格的汇总区域中，按列显示统计结果。在 TableSummary 中使用 `<tr>` 和 `<td>` 编写汇总行。多行汇总请放在同一个 TableSummary 中，表格只显示首个非空的汇总组件。

:::demo

```vue
<script setup lang="ts">
import { computed } from 'vue'
const data = [
  { key: '1', name: '苹果', qty: 10, price: 5 },
  { key: '2', name: '香蕉', qty: 20, price: 3 },
  { key: '3', name: '橙子', qty: 15, price: 4 },
]
const totalQty = computed(() => data.reduce((sum, r) => sum + r.qty, 0))
const totalAmount = computed(() => data.reduce((sum, r) => sum + r.qty * r.price, 0))
</script>

<template>
  <c-table :data-source="data">
    <c-table-column title="名称" data-index="name" column-key="name" />
    <c-table-column title="数量" data-index="qty" column-key="qty" />
    <c-table-column title="单价" data-index="price" column-key="price" />
    <c-table-summary>
      <tr>
        <td><b>合计</b></td>
        <td>{{ totalQty }}</td>
        <td>{{ totalAmount }} 元</td>
      </tr>
    </c-table-summary>
  </c-table>
</template>
```

:::

## 多行汇总

可在 default slot 内放多个 `<tr>` 渲染多行汇总。

:::demo

```vue
<script setup lang="ts">
const data = [
  { key: '1', name: '苹果', qty: 10 },
  { key: '2', name: '香蕉', qty: 20 },
]
</script>

<template>
  <c-table :data-source="data">
    <c-table-column title="名称" data-index="name" column-key="name" />
    <c-table-column title="数量" data-index="qty" column-key="qty" />
    <c-table-summary>
      <tr>
        <td>小计</td>
        <td>30</td>
      </tr>
      <tr>
        <td>含税</td>
        <td>33</td>
      </tr>
    </c-table-summary>
  </c-table>
</template>
```

:::

## API

### Props

`fixed="top"` 时仍使用原生 `<tfoot>`：DOM 顺序为 `<thead>`、`<tfoot>`、`<tbody>`，保证列标题在汇总单元格之前。初始状态汇总紧随表头；滚动使表头离开后，汇总区再固定到容器顶部。`fixed="bottom"` 与非固定状态仍把 `<tfoot>` 放在 `<tbody>` 之后。

| 属性名 | 说明                                                                         | 类型                           | 默认值  |
| ------ | ---------------------------------------------------------------------------- | ------------------------------ | ------- |
| fixed  | 滚动场景汇总行是否粘性；`true` 等同于 `'bottom'`，配合 Table `scroll.y` 使用 | `boolean \| 'top' \| 'bottom'` | `false` |

### Slots

| 插槽名  | 说明                                                  | 作用域参数 |
| ------- | ----------------------------------------------------- | ---------- |
| default | 汇总行内容，需要包一层或多层 `<tr>` / `<td>` 原生节点 | —          |
