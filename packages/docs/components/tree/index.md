# Tree 树

以树形结构展示层级数据，支持展开、勾选和拖拽排序。

## 基本使用

不传 `expandedKeys` 时默认全部折叠。默认整行可点击触发展开 / 折叠 —— 设 `expandAction="false"` 改为仅 switcher 图标响应。

:::demo

```vue
<script setup lang="ts">
const data = [
  {
    key: '0-0',
    title: '一级 1',
    children: [
      { key: '0-0-0', title: '二级 1-1' },
      {
        key: '0-0-1',
        title: '二级 1-2',
        children: [
          { key: '0-0-1-0', title: '三级 1-2-1' },
          { key: '0-0-1-1', title: '三级 1-2-2' },
        ],
      },
    ],
  },
  { key: '0-1', title: '一级 2' },
]
</script>

<template>
  <c-tree :ui="{ node: 'custom-tree' }" :data="data" default-expand-all />
</template>
```

:::

## 展开方式

`'click'`（默认）整行点击切换展开；`false` 仅 switcher 图标响应，行点击退化为纯选中。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const rowClick = ref(true)
const data = [
  {
    key: 'src',
    title: 'src',
    children: [
      { key: 'main.ts', title: 'main.ts' },
      { key: 'app.vue', title: 'app.vue' },
    ],
  },
  { key: 'readme', title: 'README.md' },
]
</script>

<template>
  <c-flex vertical :gap="12">
    <c-switch v-model="rowClick" checked-children="整行" unchecked-children="仅图标" />
    <c-tree :data="data" :expand-action="rowClick ? 'click' : false" default-expand-all />
  </c-flex>
</template>
```

:::

## 受控模式

`v-model:selected-keys`、`v-model:expanded-keys`、`v-model:checked-keys` 都支持双向绑定；只想初始化用 `default-*` 系列。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const selected = ref<string[]>([])
const expanded = ref<string[]>(['0-0'])
const data = [
  {
    key: '0-0',
    title: '组 A',
    children: [
      { key: '0-0-0', title: 'A-1' },
      { key: '0-0-1', title: 'A-2' },
    ],
  },
]
</script>

<template>
  <c-tree v-model:selected-keys="selected" v-model:expanded-keys="expanded" :data="data" />
  <p>已选：{{ selected.join(', ') || '(无)' }} ｜ 已展开：{{ expanded.join(', ') }}</p>
</template>
```

:::

## 多选

```vue
<script setup lang="ts">
import { ref } from 'vue'

const data = [
  { key: 'a', title: '项目', children: [{ key: 'b', title: '文档' }] },
  { key: 'c', title: '图片' },
]
const selected = ref<string[]>([])
</script>

<template>
  <c-tree multiple v-model:selected-keys="selected" :data="data" />
</template>
```

## 父子节点勾选联动

`checkable` 开启复选框。默认勾选父级会勾选所有可勾选后代；后代部分勾选时父级显示半选；`checkStrictly` 关闭联动。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const checked = ref<string[]>([])
const data = [
  {
    key: '0-0',
    title: '部门 A',
    children: [
      { key: '0-0-0', title: '小组 1' },
      { key: '0-0-1', title: '小组 2', disableCheckbox: true },
    ],
  },
  {
    key: '0-1',
    title: '部门 B',
    children: [
      { key: '0-1-0', title: '小组 3' },
      { key: '0-1-1', title: '小组 4' },
    ],
  },
]
</script>

<template>
  <c-tree v-model:checked-keys="checked" checkable default-expand-all :data="data" />
  <p>勾选：{{ checked.join(', ') || '(无)' }}</p>
</template>
```

:::

## 自定义字段名

```vue
<script setup lang="ts">
const data = [{ id: 1, name: '项目', items: [{ id: 2, name: '文档' }] }]
</script>

<template>
  <c-tree :data="data" :field-names="{ key: 'id', title: 'name', children: 'items' }" default-expand-all />
</template>
```

## 异步加载

`loadData` 在展开非叶子且尚未加载的节点时调用，返回 Promise。回调中给原始 node 写入 `children` 即可。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const data = ref([
  { key: 'a', title: '可异步展开 A', isLeaf: false },
  { key: 'b', title: '可异步展开 B', isLeaf: false },
])

async function loadData(node: any) {
  await new Promise((resolve) => setTimeout(resolve, 400))
  node.children = [
    { key: `${node.key}-1`, title: `${node.title} - 子 1` },
    { key: `${node.key}-2`, title: `${node.title} - 子 2` },
  ]
}
</script>

<template>
  <c-tree :data="data" :load-data="loadData" />
</template>
```

:::

## 搜索与高亮

`searchValue` 自动按节点 title 模糊匹配并保留命中节点的祖先；命中部分会用 `__highlight` span 包裹便于自定义颜色。`filterTreeNode` 接受函数自定义匹配逻辑。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const keyword = ref('1-2')
const data = [
  {
    key: '0-0',
    title: '一级 1',
    children: [
      { key: '0-0-0', title: '二级 1-1' },
      {
        key: '0-0-1',
        title: '二级 1-2',
        children: [
          { key: '0-0-1-0', title: '三级 1-2-1' },
          { key: '0-0-1-1', title: '三级 1-2-2' },
        ],
      },
    ],
  },
]
</script>

<template>
  <c-flex vertical :gap="12">
    <c-input v-model="keyword" placeholder="搜索节点 title" />
    <c-tree :data="data" :search-value="keyword" default-expand-all />
  </c-flex>
</template>
```

:::

## 自定义渲染

通过 `title` / `switcher` / `icon` 插槽自定义节点。`title` 插槽接收 `{ node, data, expanded }`，`switcher` 接收 `{ expanded, node }`。

:::demo

```vue
<script setup lang="ts">
const data = [
  { key: 'doc', title: '文档', icon: 'FileText' },
  {
    key: 'folder',
    title: '资料夹',
    icon: 'Folder',
    children: [{ key: 'sub', title: '子文档', icon: 'FileText' }],
  },
]
</script>

<template>
  <c-tree :data="data" default-expand-all>
    <template #title="{ node, expanded }">
      <strong style="color: var(--ccui-color-primary);">{{ node.raw.title }}</strong>
      <span v-if="expanded" style="margin-left: 8px; color: var(--ccui-color-text-tertiary);">(展开)</span>
    </template>
    <template #icon="{ node, expanded }">
      <c-icon :name="expanded && node.raw.icon === 'Folder' ? 'FolderOpen' : node.raw.icon" />
    </template>
  </c-tree>
</template>
```

:::

## 虚拟滚动

数据量大（数百 / 数千节点）时启用 `virtualScroll`，组件只渲染可视区 + 缓冲区：

```vue
<script setup lang="ts">
const data = Array.from({ length: 1000 }, (_, i) => ({ key: i, title: `节点 ${i + 1}` }))
</script>

<template>
  <c-tree :data="data" default-expand-all virtual-scroll :virtual-item-height="32" :virtual-max-height="400" />
</template>
```

键盘导航触发的焦点变化会自动滚到可见区。

## 节点连接线

`showLine` 启用后，每个节点按祖先深度自动渲染垂直连接线。`connector` 插槽可以替换默认渲染：

:::demo

```vue
<script setup lang="ts">
const data = [
  {
    key: 'a',
    title: 'A',
    children: [
      { key: 'a1', title: 'A-1' },
      {
        key: 'a2',
        title: 'A-2',
        children: [{ key: 'a2-1', title: 'A-2-1' }],
      },
    ],
  },
]
</script>

<template>
  <c-tree :data="data" default-expand-all show-line />
</template>
```

:::

```vue
<script setup lang="ts">
const data = [
  { key: 'a', title: '项目', children: [{ key: 'b', title: '文档' }] },
  { key: 'c', title: '图片' },
]
</script>

<template>
  <c-tree :data="data" show-line>
    <template #connector>
      <c-icon name="ChevronRight" :size="12" />
    </template>
  </c-tree>
</template>
```

## 拖拽悬停展开

启用 `draggable` 后，把节点拖到一个折叠节点上停留 `dragHoverExpandDelay`（默认 600ms）会自动展开它，方便把节点拖入深层目录。设为 0 关闭该行为。

```vue
<script setup lang="ts">
const data = [
  { key: 'a', title: '项目', children: [{ key: 'b', title: '文档' }] },
  { key: 'c', title: '图片' },
]
</script>

<template>
  <c-tree :data="data" draggable :drag-hover-expand-delay="800" />
</template>
```

## 拖拽自动滚动

启用虚拟滚动或自定义滚动容器后，拖到顶/底边缘 `dragAutoScrollEdge`（默认 32px）以内时容器按 `dragAutoScrollSpeed`（默认 12px/帧）滚动。`dragAutoScroll=false` 关闭。

```vue
<script setup lang="ts">
const data = Array.from({ length: 1000 }, (_, i) => ({ key: i, title: `节点 ${i + 1}` }))
</script>

<template>
  <c-tree
    :data="data"
    draggable
    virtual-scroll
    :virtual-max-height="240"
    :drag-auto-scroll-edge="48"
    :drag-auto-scroll-speed="20"
  />
</template>
```

## 异步加载错误重试

首次展开时模拟加载失败。点击节点旁的重试图标，或调用实例的 `retryLoad` 方法重新加载。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const treeRef = ref<{ retryLoad: (key: string) => Promise<void> }>()
const data = ref([{ key: 'docs', title: '文档', isLeaf: false }])
const failed = ref(false)

async function loadData(node: { children?: { key: string; title: string }[] }) {
  if (!failed.value) throw new Error('加载失败')
  node.children = [{ key: 'guide', title: '使用指南' }]
}
</script>

<template>
  <c-flex vertical :gap="12">
    <c-tree ref="treeRef" :data="data" :load-data="loadData" @load-error="failed = true" @load="failed = false" />
    <c-button v-if="failed" @click="treeRef?.retryLoad('docs')">重新加载</c-button>
  </c-flex>
</template>
```

:::

## 拖拽排序

`draggable` 开启后，`drop` 事件回调里给出 `{ event, node, dragNode, dropPosition }`。组件不会自动修改数据。下例只处理同级排序，请拖到目标行的上边缘或下边缘。

```vue
<script setup lang="ts">
import { ref } from 'vue'

const data = ref([
  { key: 'a', title: '项目计划' },
  { key: 'b', title: '会议记录' },
  { key: 'c', title: '交付清单' },
])

function onDrop({
  dragNode,
  node,
  dropPosition,
}: {
  dragNode: { key: string | number }
  node: { key: string | number }
  dropPosition: 'before' | 'inside' | 'after'
}) {
  if (dropPosition === 'inside' || dragNode.key === node.key) return
  const source = data.value.find((item) => item.key === dragNode.key)
  if (!source) return
  const next = data.value.filter((item) => item !== source)
  const target = next.findIndex((item) => item.key === node.key)
  if (target < 0) return
  next.splice(target + (dropPosition === 'after' ? 1 : 0), 0, source)
  data.value = next
}
</script>

<template>
  <c-tree :data="data" draggable default-expand-all @drop="onDrop" />
</template>
```

## 节点数据约束

- `key` 必须唯一；不传则按渲染顺序自动生成 `__auto_n` 兜底。
- `disableCheckbox` 与 `disabled` 区分：前者只锁勾选，后者锁选中 + 勾选 + 拖拽。
- 父子勾选联动忽略 `disabled` / `disableCheckbox` 后代——它们不计入"全选"判定。
- `loadData` 完成后由消费者直接修改原 `node.children`，组件通过 reactive 检测重新平铺。
- `drop` 事件**不会**自动改 `data`——业务实现移动逻辑。

## API

### Props

| 属性名               | 说明                                                                           | 类型                                              | 默认值    |
| -------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------- | --------- |
| data                 | 树数据                                                                         | `TreeNodeData[]`                                  | `[]`      |
| fieldNames           | 字段名映射                                                                     | `{ key?, title?, children?, disabled?, isLeaf? }` | —         |
| selectable           | 是否允许选中                                                                   | `boolean`                                         | `true`    |
| multiple             | 是否允许多选                                                                   | `boolean`                                         | `false`   |
| selectedKeys         | 选中 key，配 `v-model:selected-keys` 接管                                      | `(string \| number)[]`                            | —         |
| defaultSelectedKeys  | 初始选中 key                                                                   | `(string \| number)[]`                            | `[]`      |
| checkable            | 是否显示勾选框                                                                 | `boolean`                                         | `false`   |
| checkedKeys          | 勾选 key，配 `v-model:checked-keys` 接管                                       | `(string \| number)[]`                            | —         |
| defaultCheckedKeys   | 初始勾选 key                                                                   | `(string \| number)[]`                            | `[]`      |
| checkStrictly        | 关闭父子勾选联动                                                               | `boolean`                                         | `false`   |
| expandedKeys         | 展开 key，配 `v-model:expanded-keys` 接管                                      | `(string \| number)[]`                            | —         |
| defaultExpandedKeys  | 初始展开 key                                                                   | `(string \| number)[]`                            | `[]`      |
| defaultExpandAll     | 初始展开所有节点                                                               | `boolean`                                         | `false`   |
| disabled             | 整树禁用                                                                       | `boolean`                                         | `false`   |
| loadData             | 异步加载子节点；展开未加载节点时调用                                           | `(node) => Promise<void>`                         | —         |
| draggable            | 是否允许拖拽                                                                   | `boolean`                                         | `false`   |
| showLine             | 是否显示连接线（保留接口，样式可由消费者扩展）                                 | `boolean`                                         | `false`   |
| blockNode            | 是否独占整行                                                                   | `boolean`                                         | `false`   |
| expandAction         | 点击节点正文是否切换展开；`false` 仅 switcher 图标可展开                       | `'click' \| false`                                | `'click'` |
| searchValue          | 搜索关键字（默认按 title 子串匹配）                                            | `string`                                          | `''`      |
| filterTreeNode       | 自定义过滤谓词，返回 true 命中                                                 | `(node, parentKeys) => boolean`                   | —         |
| indentSize           | 每级缩进像素                                                                   | `number`                                          | `24`      |
| virtualScroll        | 启用虚拟滚动                                                                   | `boolean`                                         | `false`   |
| virtualItemHeight    | 虚拟滚动单项高度（px）                                                         | `number`                                          | `32`      |
| virtualMaxHeight     | 虚拟滚动可视高度（px）                                                         | `number`                                          | `320`     |
| focusedKey           | 聚焦节点 key，配 `v-model:focused-key` 接管                                    | `string \| number`                                | —         |
| dragHoverExpandDelay | 拖到 inside 区停留多少 ms 后自动展开，0 关闭                                   | `number`                                          | `600`     |
| dragAutoScroll       | 拖到滚动容器边缘自动滚动                                                       | `boolean`                                         | `true`    |
| dragAutoScrollEdge   | 触发 auto-scroll 的边缘范围（px）                                              | `number`                                          | `32`      |
| dragAutoScrollSpeed  | auto-scroll 每帧滚动距离（px）                                                 | `number`                                          | `12`      |
| ui                   | 为指定区域添加类名，可用区域为 `root`、`node`、`switcher`、`checkbox`、`label` | `Partial<Record<区域名, string>>`                 | —         |
| unstyled             | 是否移除默认外观                                                               | `boolean`                                         | `false`   |
| classNames           | 为指定区域添加类名，可用区域为 `root`、`node`、`switcher`、`label`             | `Partial<Record<区域名, string>>`                 | —         |
| styles               | 设置与 `classNames` 相同区域的内联样式                                         | `Partial<Record<区域名, CSSProperties>>`          | —         |

### Events

| 事件名                                       | 说明                 | 回调参数                                                                                        |
| -------------------------------------------- | -------------------- | ----------------------------------------------------------------------------------------------- |
| update:selected-keys                         | 选中变化（v-model）  | `(keys)`                                                                                        |
| update:checked-keys                          | 勾选变化（v-model）  | `(keys)`                                                                                        |
| update:expanded-keys                         | 展开变化（v-model）  | `(keys)`                                                                                        |
| update:focused-key                           | 聚焦变化（v-model）  | `(key)`                                                                                         |
| focus-change                                 | 聚焦节点变化         | `(key)`                                                                                         |
| load-error                                   | 异步加载失败         | `({ error, node })`                                                                             |
| select                                       | 选中变化             | `(keys, { selectedKeys, selected, node, event })`                                               |
| check                                        | 勾选变化             | `(keys, { checkedKeys, halfCheckedKeys, checked, node, event })`                                |
| expand                                       | 展开变化             | `(keys, { expanded, node })`                                                                    |
| load                                         | 异步加载完成         | `(loadedKeys, { node })`                                                                        |
| drop                                         | 拖拽放下             | `({ event, node, dragNode, dropPosition })` <br/> `dropPosition: 'before' / 'inside' / 'after'` |
| dragstart / dragenter / dragover / dragleave | 标准拖拽生命周期事件 | `({ event, node })`                                                                             |

### Slots

| 插槽名    | 说明                                           | 作用域参数                                |
| --------- | ---------------------------------------------- | ----------------------------------------- |
| title     | 自定义节点标题                                 | `{ node, data, expanded }`                |
| switcher  | 自定义展开 / 折叠箭头（含 loading / 错误状态） | `{ expanded, node, loading, loadFailed }` |
| icon      | 自定义节点前缀图标                             | `{ node, expanded }`                      |
| connector | `showLine` 时每根连接线的内容                  | `{ depth, node }`                         |

### Methods

| 方法名               | 说明                                  | 类型                     |
| -------------------- | ------------------------------------- | ------------------------ |
| `retryLoad(key)`     | 重试 `loadData`，常用于错误后手动恢复 | `(key) => Promise<void>` |
| `isNodeLoading(key)` | 节点是否正在异步加载                  | `(key) => boolean`       |
| `hasLoadError(key)`  | 节点最近一次 `loadData` 是否失败      | `(key) => boolean`       |

### Types

```ts
type TreeNodeKey = string | number

interface TreeNodeData {
  key?: TreeNodeKey
  title?: VNodeChild | string
  children?: TreeNodeData[]
  disabled?: boolean
  disableCheckbox?: boolean
  selectable?: boolean
  isLeaf?: boolean
  icon?: VNodeChild
  [key: string]: unknown
}

interface FlattenedTreeNode {
  key: TreeNodeKey
  raw: TreeNodeData
  title: VNodeChild | string
  level: number
  parentKeys: TreeNodeKey[]
  isLeaf: boolean
  disabled: boolean
  disableCheckbox: boolean
  selectable: boolean
  hasChildren: boolean
  childKeys: TreeNodeKey[]
}

type TreeDropPosition = 'before' | 'inside' | 'after'
```
