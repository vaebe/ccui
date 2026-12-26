# TableColumn 表格列

在 Table 的默认插槽中声明一列，设置表头和单元格内容。

## 基本使用

在表格中为每列指定标题和对应的数据字段。如果同时传入非空的 `columns` 数组，表格会优先使用数组配置并忽略模板中的列。

:::demo

```vue
<script setup lang="ts">
const data = [
  { key: '1', name: 'Tom', age: 28, role: 'admin' },
  { key: '2', name: 'Alice', age: 32, role: 'user' },
  { key: '3', name: 'Bob', age: 24, role: 'user' },
]
</script>

<template>
  <c-table :data-source="data">
    <c-table-column title="姓名" data-index="name" column-key="name" />
    <c-table-column title="年龄" data-index="age" column-key="age" :sorter="true" />
    <c-table-column title="角色" data-index="role" column-key="role" />
  </c-table>
</template>
```

:::

## 自定义单元格

`customRender` scoped slot 优先于同名 prop；`scope` 含 `{ text, record, index, column }`。

:::demo

```vue
<script setup lang="ts">
const data = [
  { key: '1', name: 'Tom', age: 28 },
  { key: '2', name: 'Alice', age: 32 },
]
</script>

<template>
  <c-table :data-source="data">
    <c-table-column title="姓名" data-index="name" column-key="name" />
    <c-table-column title="年龄" data-index="age" column-key="age">
      <template #customRender="{ text }">
        <c-tag :type="text > 30 ? 'warning' : 'info'">{{ text }} 岁</c-tag>
      </template>
    </c-table-column>
  </c-table>
</template>
```

:::

## 动态列

使用 `v-for` 根据配置生成列，或使用 `v-if` 控制某一列是否显示。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const showRole = ref(true)
const data = [
  { key: '1', name: 'Tom', age: 28, role: 'admin' },
  { key: '2', name: 'Alice', age: 32, role: 'user' },
]
</script>

<template>
  <c-space direction="vertical">
    <c-switch v-model="showRole" /> 显示角色列
    <c-table :data-source="data">
      <c-table-column title="姓名" data-index="name" column-key="name" />
      <c-table-column title="年龄" data-index="age" column-key="age" />
      <c-table-column v-if="showRole" title="角色" data-index="role" column-key="role" />
    </c-table>
  </c-space>
</template>
```

:::

## 排序与筛选

`sorter` / `filters` 与 columns 数组里同名字段语义一致。

:::demo

```vue
<script setup lang="ts">
const data = [
  { key: '1', name: 'Tom', age: 28, role: 'admin' },
  { key: '2', name: 'Alice', age: 32, role: 'user' },
  { key: '3', name: 'Bob', age: 24, role: 'user' },
]
const roleFilters = [
  { text: '管理员', value: 'admin' },
  { text: '普通用户', value: 'user' },
]
</script>

<template>
  <c-table :data-source="data">
    <c-table-column title="姓名" data-index="name" column-key="name" />
    <c-table-column title="年龄" data-index="age" column-key="age" :sorter="true" />
    <c-table-column title="角色" data-index="role" column-key="role" :filters="roleFilters" :filter-multiple="false" />
  </c-table>
</template>
```

:::

## API

### Props

| 属性名         | 说明                                                    | 类型                                      | 默认值 |
| -------------- | ------------------------------------------------------- | ----------------------------------------- | ------ |
| title          | 列标题                                                  | `string`                                  | `''`   |
| dataIndex      | 字段路径，支持 `'a.b'` 字符串或 `['a','b']` 数组        | `string \| Array<string \| number>`       | —      |
| columnKey      | 列 key（用于 sorter / filter 标识；不传则用 dataIndex） | `string`                                  | —      |
| width          | 列宽度                                                  | `string \| number`                        | —      |
| align          | 内容对齐                                                | `'left' \| 'center' \| 'right'`           | —      |
| fixed          | 固定列方向                                              | `'left' \| 'right'`                       | —      |
| sorter         | 是否可排序 / 自定义排序函数                             | `boolean \| (a, b) => number`             | —      |
| sortOrder      | 受控排序态                                              | `'ascend' \| 'descend' \| null`           | —      |
| filters        | 过滤选项                                                | `{ text, value }[]`                       | —      |
| filteredValue  | 受控过滤态                                              | `Array`                                   | —      |
| filterMultiple | 是否多选过滤                                            | `boolean`                                 | `true` |
| customRender   | 函数式自定义渲染（slot 优先）                           | `(scope) => VNodeChild`                   | —      |
| onCell         | 单元格 props 工厂                                       | `(record, index) => TableCellRenderProps` | —      |
| onHeaderCell   | 表头单元格 props 工厂                                   | `(column) => TableCellRenderProps`        | —      |

### Slots

| 插槽名       | 说明             | 作用域参数                        |
| ------------ | ---------------- | --------------------------------- |
| customRender | 自定义单元格内容 | `{ text, record, index, column }` |
