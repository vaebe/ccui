# TreeSelect 树选择

从树形下拉列表中选择节点。单选时返回节点值，多选时返回值数组。

## 基本使用

最简单用法。点击任意节点（含父节点）提交并关闭面板。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string | null>(null)
const treeData = [
  {
    value: 'parent-1',
    label: '父节点 1',
    children: [
      { value: 'leaf-1-1', label: '叶子 1-1' },
      { value: 'leaf-1-2', label: '叶子 1-2' },
    ],
  },
  {
    value: 'parent-2',
    label: '父节点 2',
    children: [
      { value: 'leaf-2-1', label: '叶子 2-1' },
      { value: 'leaf-2-2', label: '叶子 2-2' },
    ],
  },
]
</script>

<template>
  <c-tree-select
    :ui="{ inputWrap: 'custom-tree-select' }"
    v-model="value"
    :tree-data="treeData"
    tree-default-expand-all
  />
</template>
```

:::

## 勾选多项

`multiple` 打开多选；默认 `treeCheckable=true`，节点前显示 checkbox。父节点勾选默认会带上子节点（除非 `treeCheckStrictly`）。多选模式下输入框渲染 tags，超过 `maxTagCount` 折叠成 `+ N`。

勾选模式返回全部已选节点的值，不包含半选节点。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string[] | null>(null)
const treeData = [
  {
    value: 'p1',
    label: '父 1',
    children: [
      { value: 'p1-1', label: '子 1-1' },
      { value: 'p1-2', label: '子 1-2' },
    ],
  },
  {
    value: 'p2',
    label: '父 2',
    children: [
      { value: 'p2-1', label: '子 2-1' },
      { value: 'p2-2', label: '子 2-2' },
    ],
  },
]
</script>

<template>
  <c-tree-select v-model="value" :tree-data="treeData" multiple tree-default-expand-all :max-tag-count="2" />
</template>
```

:::

## 父子节点独立勾选

开启后父子节点的勾选状态完全独立（勾父不连子，勾子不影响父）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string[] | null>(null)
const treeData = [
  {
    value: 'p1',
    label: '父 1',
    children: [
      { value: 'p1-1', label: '子 1-1' },
      { value: 'p1-2', label: '子 1-2' },
    ],
  },
]
</script>

<template>
  <c-tree-select v-model="value" :tree-data="treeData" multiple tree-check-strictly tree-default-expand-all />
</template>
```

:::

## 无复选框多选

`treeCheckable=false` 时多选走 `c-tree` 的 multiple selectable 模式：不显示 checkbox，点击节点高亮并加入选中集合。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string[] | null>(null)
const treeData = [
  {
    value: 'a',
    label: 'A',
    children: [{ value: 'a1', label: 'A1' }],
  },
]
</script>

<template>
  <c-tree-select v-model="value" :tree-data="treeData" multiple :tree-checkable="false" tree-default-expand-all />
</template>
```

:::

## 自定义字段名

如果数据源字段不叫 `label / value / children / disabled`，用 `fieldNames` 映射。组件内部会自动转成 `c-tree` 期望的 `title / key / children / disabled`。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string | null>(null)
const treeData = [
  {
    v: 'a',
    l: 'A',
    kids: [{ v: 'a1', l: 'A1' }],
  },
]
const fieldNames = { label: 'l', value: 'v', children: 'kids' }
</script>

<template>
  <c-tree-select v-model="value" :tree-data="treeData" :field-names="fieldNames" tree-default-expand-all />
</template>
```

:::

## 不同尺寸

使用 `size` 调整组件尺寸。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string | null>(null)
const treeData = [{ value: 'a', label: 'A', children: [{ value: 'a1', label: 'A1' }] }]
</script>

<template>
  <c-flex vertical align="flex-start" :gap="12">
    <c-tree-select v-model="value" :tree-data="treeData" size="sm" />
    <c-tree-select v-model="value" :tree-data="treeData" />
    <c-tree-select v-model="value" :tree-data="treeData" size="lg" />
  </c-flex>
</template>
```

:::

## 表单联动

放进 `c-form-item` 内时，`status` 会自动跟随 `FormItem` 的校验状态。

:::demo

```vue
<script setup lang="ts">
import { reactive, ref } from 'vue'

const form = reactive<{ owner: string | null }>({ owner: null })
const formRef = ref<{ validate: () => Promise<boolean> } | null>(null)
const rules = { owner: [{ required: true, message: '请选择负责人' }] }
const treeData = [
  {
    value: 'team-a',
    label: '团队 A',
    children: [
      { value: 'alice', label: 'Alice' },
      { value: 'bob', label: 'Bob' },
    ],
  },
]
</script>

<template>
  <c-form ref="formRef" :model="form" :rules="rules" :label-col="{ span: 4 }" :wrapper-col="{ span: 20 }">
    <c-form-item name="owner" label="负责人" prop="owner">
      <c-tree-select v-model="form.owner" :tree-data="treeData" tree-default-expand-all />
    </c-form-item>
    <c-flex justify="flex-end">
      <c-button type="primary" @click="formRef?.validate()">校验</c-button>
    </c-flex>
  </c-form>
</template>
```

:::

## 弹层容器

把面板挂到 `document.body` 或自定义容器，避开 overflow 滚动裁切。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string | null>(null)
const treeData = [{ value: 'a', label: 'A', children: [{ value: 'a1', label: 'A1' }] }]
</script>

<template>
  <c-tree-select v-model="value" :tree-data="treeData" popup-append-to-body />
</template>
```

:::

## 外观变体

录入组件统一 `variant` 形态。四档：`outlined`（默认）/ `filled` / `borderless` / `underlined`。

:::demo

```vue
<template>
  <div style="margin-bottom: 12px">
    <c-segmented v-model="variant" :options="['outlined', 'filled', 'borderless', 'underlined']" />
  </div>
  <c-tree-select v-model="value" :variant="variant" :tree-data="data" placeholder="请选择" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
const variant = ref('outlined')
const value = ref('')
const data = [
  {
    key: '1',
    title: '父节点 1',
    children: [
      { key: '1-1', title: '叶子 1-1' },
      { key: '1-2', title: '叶子 1-2' },
    ],
  },
  { key: '2', title: '父节点 2' },
]
</script>
```

:::

## 搜索节点

设置 `showSearch=true` 在浮层顶部渲染搜索框，默认按节点 label 子串匹配（大小写不敏感），命中的节点及其祖先都会显示。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string | null>(null)
const treeData = [
  {
    value: 'beijing',
    label: '北京',
    children: [
      { value: 'haidian', label: '海淀区' },
      { value: 'chaoyang', label: '朝阳区' },
      { value: 'xicheng', label: '西城区' },
    ],
  },
  {
    value: 'shanghai',
    label: '上海',
    children: [
      { value: 'pudong', label: '浦东新区' },
      { value: 'huangpu', label: '黄浦区' },
      { value: 'minhang', label: '闵行区' },
    ],
  },
]
</script>

<template>
  <c-tree-select v-model="value" :tree-data="treeData" show-search tree-default-expand-all />
</template>
```

:::

## 自定义过滤

`showSearch` 对象形态 `{ filterTreeNode, treeNodeFilterProp }`：`filterTreeNode(input, node)` 自定义命中规则；`treeNodeFilterProp` 切到非 label 字段做子串匹配。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string | null>(null)
const treeData = [
  {
    value: 'fe',
    label: '前端',
    pinyin: 'qianduan',
    children: [
      { value: 'vue', label: 'Vue.js', pinyin: 'vue' },
      { value: 'react', label: 'React', pinyin: 'react' },
    ],
  },
  {
    value: 'be',
    label: '后端',
    pinyin: 'houduan',
    children: [
      { value: 'go', label: 'Go', pinyin: 'go' },
      { value: 'node', label: 'Node.js', pinyin: 'node' },
    ],
  },
]

// 业务：拼音 + label 双字段匹配
function filterTreeNode(input: string, node: Record<string, unknown>) {
  if (!input) return true
  const kw = input.toLowerCase()
  return String(node.label).toLowerCase().includes(kw) || String(node.pinyin).includes(kw)
}
</script>

<template>
  <c-tree-select v-model="value" :tree-data="treeData" :show-search="{ filterTreeNode }" tree-default-expand-all />
</template>
```

:::

## 异步加载

`loadData(node)` 返回 Promise；resolve 后向 node.children 写入数据并触发响应式更新。父节点须显式 `isLeaf: false` 才会触发懒加载。

:::demo

```vue
<script setup lang="ts">
import { reactive, ref } from 'vue'

const value = ref<string | null>(null)
const treeData = reactive([
  { value: 'org-a', label: '部门 A', isLeaf: false },
  { value: 'org-b', label: '部门 B', isLeaf: false },
])

async function loadData(node: { value: string; label: string; children?: unknown[] }) {
  await new Promise((r) => setTimeout(r, 500))
  // mutate 注入子节点
  node.children = [
    { value: `${node.value}-1`, label: `${node.label} 小组 1` },
    { value: `${node.value}-2`, label: `${node.label} 小组 2` },
  ]
}
</script>

<template>
  <c-tree-select v-model="value" :tree-data="treeData" :load-data="loadData" placeholder="点开节点触发懒加载" />
</template>
```

:::

## API

### Props

| 属性名                  | 说明                                                                            | 类型                                                       | 默认值                  |
| ----------------------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------- | ----------------------- |
| modelValue              | 选中值（单选时为单值，多选时为数组）                                            | `string \| number \| (string \| number)[] \| null`         | —                       |
| treeData                | 数据源（递归 children）                                                         | `TreeNodeData[]`                                           | `[]`                    |
| fieldNames              | 字段名映射                                                                      | `{ label?, value?, children?, disabled? }`                 | `{}`                    |
| multiple                | 是否多选                                                                        | `boolean`                                                  | `false`                 |
| treeCheckable           | 多选模式下是否在节点前展示 checkbox（false 则走 multiple selectable）           | `boolean`                                                  | `true`                  |
| treeCheckStrictly       | 多选 + checkable 时，父子节点是否严格独立                                       | `boolean`                                                  | `false`                 |
| treeDefaultExpandAll    | 默认全部展开                                                                    | `boolean`                                                  | `false`                 |
| treeDefaultExpandedKeys | 默认展开的节点 keys                                                             | `(string \| number)[]`                                     | `[]`                    |
| placeholder             | 占位文案                                                                        | `string`                                                   | `请选择`                |
| disabled                | 是否禁用                                                                        | `boolean`                                                  | `false`                 |
| clearable               | 是否显示清除按钮                                                                | `boolean`                                                  | `true`                  |
| size                    | 输入框尺寸                                                                      | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'`                     | `'md'`                  |
| status                  | 校验状态；置于 `FormItem` 时自动继承                                            | `'' \| 'error' \| 'warning' \| ...`                        | `''`                    |
| placement               | 浮层方位                                                                        | `'bottomLeft' \| 'bottomRight' \| 'topLeft' \| 'topRight'` | `'bottomLeft'`          |
| popupClassName          | 浮层根元素自定义 class                                                          | `string`                                                   | —                       |
| popupAppendToBody       | 是否把浮层 Teleport 到 `document.body`                                          | `boolean`                                                  | `false`                 |
| getPopupContainer       | 自定义浮层挂载点                                                                | `(trigger: HTMLElement \| null) => HTMLElement \| null`    | —                       |
| autoFocus               | 挂载后自动 focus 输入框                                                         | `boolean`                                                  | `false`                 |
| inputReadOnly           | 输入框只读（仅单选模式有 input 元素）                                           | `boolean`                                                  | `true`                  |
| transitionName          | 浮层过渡名                                                                      | `string`                                                   | `ccui-tree-select-fade` |
| maxTagCount             | 多选模式输入框最多渲染几个 tag                                                  | `number`                                                   | `3`                     |
| notFoundContent         | 空数据文案                                                                      | `string`                                                   | `暂无数据`              |
| popupMaxHeight          | 浮层最大高度（px）                                                              | `number`                                                   | `280`                   |
| showSearch              | 是否开启搜索过滤；对象形态 `{ filterTreeNode?, treeNodeFilterProp? }`           | `boolean \| TreeSelectShowSearchConfig`                    | `false`                 |
| searchPlaceholder       | 搜索框占位文案（`showSearch` 启用时生效；走 ConfigProvider locale 兜底）        | `string`                                                   | `搜索`                  |
| loadData                | 异步加载子节点；与节点的 `isLeaf=false` 配合，resolve 后向 node.children mutate | `(node: TreeNodeData) => Promise<void>`                    | —                       |
| ui                      | 为指定区域添加类名，可用区域为 `root`、`inputWrap`、`popup`、`search`、`tag`    | `Partial<Record<区域名, string>>`                          | —                       |
| unstyled                | 是否移除默认外观                                                                | `boolean`                                                  | `false`                 |
| classNames              | 为指定区域添加类名，可用区域为 `root`、`inputWrap`、`popup`                     | `Partial<Record<区域名, string>>`                          | —                       |
| styles                  | 设置与 `classNames` 相同区域的内联样式                                          | `Partial<Record<区域名, CSSProperties>>`                   | —                       |

### Events

| 事件名               | 说明                              | 回调参数                                                  |
| -------------------- | --------------------------------- | --------------------------------------------------------- |
| update:modelValue    | 选中变化或清除时                  | `(value: string \| number \| (string\|number)[] \| null)` |
| change               | 选中变化或清除时（带 label 数组） | `(value, labels: string[])`                               |
| popup-visible-change | 浮层打开 / 关闭时                 | `(open: boolean)`                                         |
| focus                | 输入框聚焦                        | —                                                         |
| blur                 | 输入框失焦                        | —                                                         |

### Types

#### 顶层常量

以下常量可从 `@vaebe/ccui` 导入。当前组件不支持通过 `showCheckedStrategy` 切换返回策略。

```ts
import { TREE_SELECT_SHOW_ALL, TREE_SELECT_SHOW_CHILD, TREE_SELECT_SHOW_PARENT } from '@vaebe/ccui'

// TREE_SELECT_SHOW_PARENT === 'SHOW_PARENT'
// TREE_SELECT_SHOW_CHILD  === 'SHOW_CHILD'
// TREE_SELECT_SHOW_ALL    === 'SHOW_ALL'
```

| 常量                    | 说明                                                    |
| ----------------------- | ------------------------------------------------------- |
| TREE_SELECT_SHOW_PARENT | `showCheckedStrategy` 取值：父子都选中时只输出父节点    |
| TREE_SELECT_SHOW_CHILD  | `showCheckedStrategy` 取值：只输出叶子节点              |
| TREE_SELECT_SHOW_ALL    | `showCheckedStrategy` 取值：输出所有选中节点（父 + 子） |
