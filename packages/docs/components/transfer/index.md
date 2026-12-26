# Transfer 穿梭框

在两个列表之间移动选中项，适合分配权限或选择展示字段。

## 基本使用

`data-source` 给全集，`v-model:target-keys` 控制右侧 keys，`v-model:selected-keys` 控制双列勾选状态。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const data = Array.from({ length: 8 }).map((_, i) => ({
  key: String(i),
  title: `内容 ${i}`,
  description: `描述 ${i}`,
}))
const target = ref<string[]>(['2', '3'])
const selected = ref<string[]>([])
</script>

<template>
  <c-transfer
    v-model:target-keys="target"
    v-model:selected-keys="selected"
    :data-source="data"
    :titles="['源', '目标']"
  />
</template>
```

:::

## 搜索

`show-search` 在两列上方各显示一个搜索框，按 `title`（或自定义 `filterOption`）过滤当前列。

筛选后只移动当前可见的可用项。隐藏项保留勾选状态，禁用项留在原列。列表不支持虚拟滚动，切换文字方向不会交换两列的位置。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const data = ['Apple', 'Banana', 'Cherry', 'Durian', 'Elderberry'].map((t, i) => ({
  key: String(i),
  title: t,
}))
const target = ref<string[]>([])
const selected = ref<string[]>([])
</script>

<template>
  <c-transfer
    :ui="{ column: 'custom-transfer' }"
    v-model:target-keys="target"
    v-model:selected-keys="selected"
    :data-source="data"
    show-search
  />
</template>
```

:::

## 自定义渲染

`render` 函数（或 `render` slot）自定义单项展示，可以加图标、副标题、tag 等。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const data = [
  { key: '1', title: '管理员', description: '可读写' },
  { key: '2', title: '编辑', description: '可读写文档' },
  { key: '3', title: '访客', description: '只读' },
]
const target = ref<string[]>([])
const selected = ref<string[]>([])
</script>

<template>
  <c-transfer v-model:target-keys="target" v-model:selected-keys="selected" :data-source="data">
    <template #render="{ item }">
      <span
        ><strong>{{ item.title }}</strong> ·
        <small style="color:var(--ccui-color-text-tertiary)">{{ item.description }}</small></span
      >
    </template>
  </c-transfer>
</template>
```

:::

## 禁用选项和整个列表

每条数据可单独 `disabled`；整体 `disabled` 让两列都失去交互。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const data = [
  { key: '1', title: 'Apple' },
  { key: '2', title: 'Banana', disabled: true },
  { key: '3', title: 'Cherry' },
]
const target = ref<string[]>([])
const selected = ref<string[]>([])
</script>

<template>
  <c-transfer v-model:target-keys="target" v-model:selected-keys="selected" :data-source="data" />
</template>
```

:::

## 自定义文案

`titles` 替换列标题；`operations` 替换中间按钮文案；`locale` 替换搜索 placeholder / 空数据提示 / 单位词。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const data = [
  { key: '1', title: 'Apple' },
  { key: '2', title: 'Banana' },
  { key: '3', title: 'Cherry' },
]
const target = ref<string[]>([])
const selected = ref<string[]>([])
</script>

<template>
  <c-transfer
    v-model:target-keys="target"
    v-model:selected-keys="selected"
    :data-source="data"
    :titles="['可选', '已选']"
    :operations="['加入', '移除']"
    :locale="{ itemUnit: '项', itemsUnit: '项', searchPlaceholder: '过滤', notFoundContent: '空' }"
    show-search
  />
</template>
```

:::

## 自定义全选区图标

`selections-icon` slot 在每列头部全选区追加一枚状态图标，scope 是 `{ direction, selectedCount, totalCount }`，可以根据「左/右列、当前已勾几个」切换图标。同时设置属性和插槽时，优先使用插槽。

:::demo

```vue
<script setup lang="ts">
import { Star } from '@vaebe/ccui-icons/icons/star'
import { Check } from '@vaebe/ccui-icons/icons/check'
import { ref } from 'vue'

const data = [
  { key: '1', title: '管理员' },
  { key: '2', title: '编辑' },
  { key: '3', title: '访客' },
  { key: '4', title: '审计员' },
]
const target = ref<string[]>(['2'])
const selected = ref<string[]>([])
</script>

<template>
  <c-transfer
    v-model:target-keys="target"
    v-model:selected-keys="selected"
    :data-source="data"
    :titles="['可选角色', '已分配']"
  >
    <template #selections-icon="{ direction, selectedCount, totalCount }">
      <span v-if="direction === 'right'"><Star /> {{ selectedCount }}/{{ totalCount }}</span>
      <span v-else><Check /> {{ selectedCount }}/{{ totalCount }}</span>
    </template>
  </c-transfer>
</template>
```

:::

## API

### Props

| 属性名         | 说明                                                                                             | 类型                                                          | 默认值     |
| -------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------- | ---------- |
| dataSource     | 全部数据。`{ key, title?, description?, disabled? }`                                             | `TransferItem[]`                                              | `[]`       |
| targetKeys     | 在右侧（target）的 key 集合，支持 `v-model:targetKeys`                                           | `string[]`                                                    | `[]`       |
| selectedKeys   | 跨两列勾选的 key，支持 `v-model:selectedKeys`                                                    | `string[]`                                                    | `[]`       |
| titles         | 两列标题                                                                                         | `[string, string]`                                            | `['', '']` |
| operations     | 中间按钮文案：[右移, 左移]；为空时回退到内置 chevron 图标                                        | `[string, string]`                                            | `['', '']` |
| showSearch     | 显示搜索框                                                                                       | `boolean`                                                     | `false`    |
| filterOption   | 自定义过滤；不传走默认 title 包含匹配                                                            | `(input: string, item: TransferItem) => boolean`              | —          |
| disabled       | 整体禁用                                                                                         | `boolean`                                                     | `false`    |
| render         | 自定义单项渲染                                                                                   | `(item: TransferItem) => string \| VNode`                     | —          |
| locale         | 自定义文案                                                                                       | `{ itemUnit, itemsUnit, notFoundContent, searchPlaceholder }` | —          |
| pagination     | 分页配置：`true` 用默认 pageSize=10，数字指定 pageSize                                           | `boolean \| number`                                           | `false`    |
| draggable      | 是否允许右侧列表拖拽排序                                                                         | `boolean`                                                     | `false`    |
| selectionsIcon | 头部全选区状态图标，优先使用同名插槽                                                             | `string \| VNode`                                             | —          |
| ui             | 为指定区域添加类名，可用区域为 `root`、`column`、`header`、`search`、`list`、`item`、`operation` | `Partial<Record<区域名, string>>`                             | —          |
| unstyled       | 是否移除默认外观                                                                                 | `boolean`                                                     | `false`    |

### Events

| 事件名              | 说明                         | 回调参数                                               |
| ------------------- | ---------------------------- | ------------------------------------------------------ |
| update:targetKeys   | 移动后右侧 keys 变化         | `(keys: string[])`                                     |
| update:selectedKeys | 勾选 / 全选变化              | `(keys: string[])`                                     |
| change              | 点击移动按钮                 | `(targetKeys, direction: 'left' \| 'right', moveKeys)` |
| select-change       | 双列勾选状态变化（拆出左右） | `(sourceSelectedKeys, targetSelectedKeys)`             |
| search              | 搜索框输入                   | `(direction: 'left' \| 'right', value: string)`        |

### Slots

| 插槽名          | 说明                         | 作用域参数                                 |
| --------------- | ---------------------------- | ------------------------------------------ |
| render          | 自定义单项渲染               | `{ item }`                                 |
| selectAllLabels | 自定义每列头部全选区标签内容 | `{ direction, selectedCount, totalCount }` |
| selectionsIcon  | 自定义每列头部全选区状态图标 | `{ direction, selectedCount, totalCount }` |
