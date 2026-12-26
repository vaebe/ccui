# Cascader 级联选择

按层级逐步选择选项，适合选择地区或分类路径。

## 基本使用

`options` 是递归 `children` 的树结构，叶子节点点击后提交完整路径。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string[] | null>(null)
const options = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      {
        value: 'hangzhou',
        label: '杭州',
        children: [
          { value: 'xihu', label: '西湖' },
          { value: 'binjiang', label: '滨江' },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [
      {
        value: 'nanjing',
        label: '南京',
        children: [{ value: 'gulou', label: '鼓楼' }],
      },
    ],
  },
]
</script>

<template>
  <c-cascader size="md" :ui="{ popup: 'suggestions' }" v-model="value" :options="options" />
</template>
```

:::

## 选择中间节点

`change-on-select` 让任何一级都能触发提交，面板继续保持打开直到点击叶子或点击外部关闭。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string[] | null>(null)
const options = [
  {
    value: 'a',
    label: 'A',
    children: [
      { value: 'a1', label: 'A1', children: [{ value: 'a11', label: 'A1-1' }] },
      { value: 'a2', label: 'A2' },
    ],
  },
]
</script>

<template>
  <c-cascader v-model="value" :options="options" change-on-select />
</template>
```

:::

## 自定义字段名

如果数据源字段不叫 `label / value / children / disabled`，用 `fieldNames` 映射。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string[] | null>(null)
const options = [
  {
    v: 'cn',
    l: '中国',
    kids: [
      {
        v: 'zj',
        l: '浙江',
        kids: [{ v: 'hz', l: '杭州' }],
      },
    ],
  },
]
const fieldNames = { label: 'l', value: 'v', children: 'kids' }
</script>

<template>
  <c-cascader v-model="value" :options="options" :field-names="fieldNames" />
</template>
```

:::

## 禁用某项

在选项上设 `disabled: true`，整个节点不可点击；其子树仍可通过其他路径到达。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string[] | null>(null)
const options = [
  {
    value: 'a',
    label: 'A',
    children: [
      { value: 'a1', label: 'A1（可选）' },
      { value: 'a2', label: 'A2（禁用）', disabled: true, children: [{ value: 'a21', label: 'A2-1' }] },
    ],
  },
]
</script>

<template>
  <c-cascader v-model="value" :options="options" />
</template>
```

:::

## 自定义路径展示

`display-render` 接收 `(labels: string[], selectedOptions: CascaderOption[])`，返回想要的展示文本。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string[] | null>(['zhejiang', 'hangzhou'])
const options = [{ value: 'zhejiang', label: '浙江', children: [{ value: 'hangzhou', label: '杭州' }] }]
const displayRender = (labels: string[]) => labels.map((l) => `「${l}」`).join('')
</script>

<template>
  <c-cascader v-model="value" :options="options" :display-render="displayRender" />
</template>
```

:::

## 不同尺寸

使用 `size` 调整组件尺寸。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string[] | null>(null)
const options = [{ value: 'a', label: 'A', children: [{ value: 'a1', label: 'A1' }] }]
</script>

<template>
  <c-flex vertical align="flex-start" :gap="12">
    <c-cascader v-model="value" :options="options" size="small" />
    <c-cascader v-model="value" :options="options" />
    <c-cascader v-model="value" :options="options" size="large" />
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

const form = reactive<{ region: string[] | null }>({ region: null })
const formRef = ref<{ validate: () => Promise<boolean> } | null>(null)
const rules = { region: [{ required: true, message: '请选择地区' }] }
const options = [{ value: 'zhejiang', label: '浙江', children: [{ value: 'hangzhou', label: '杭州' }] }]
</script>

<template>
  <c-form ref="formRef" :model="form" :rules="rules" :label-col="{ span: 4 }" :wrapper-col="{ span: 20 }">
    <c-form-item name="region" label="地区" prop="region">
      <c-cascader v-model="form.region" :options="options" />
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

const value = ref<string[] | null>(null)
const options = [{ value: 'a', label: 'A', children: [{ value: 'a1', label: 'A1' }] }]
</script>

<template>
  <c-cascader v-model="value" :options="options" popup-append-to-body />
</template>
```

:::

## 悬停展开

`expand-trigger="hover"` 时，鼠标移到非叶子节点即展开下一列；hover 不触发 emit。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref([])
const options = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      { value: 'hangzhou', label: '杭州', children: [{ value: 'xihu', label: '西湖' }] },
      { value: 'ningbo', label: '宁波', children: [{ value: 'haishu', label: '海曙' }] },
    ],
  },
]
</script>

<template>
  <c-cascader v-model="value" :options="options" expand-trigger="hover" />
</template>
```

:::

## 搜索选项

`show-search` 时 input 可输入，面板换成扁平匹配列表；默认按 label includes 匹配，传 `{ filter }` 可自定义。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref([])
const options = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      { value: 'hangzhou', label: '杭州', children: [{ value: 'xihu', label: '西湖' }] },
      { value: 'ningbo', label: '宁波', children: [{ value: 'haishu', label: '海曙' }] },
    ],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [{ value: 'nanjing', label: '南京', children: [{ value: 'gulou', label: '鼓楼' }] }],
  },
]
</script>

<template>
  <c-cascader v-model="value" :options="options" show-search />
</template>
```

:::

## 搜索结果数量与排序

`show-search` 还支持 `limit`（命中数上限，默认 `50`，超出后只渲染前 N 条）和 `sort`（命中结果排序器，签名同 `Array.sort` 比较器但多接 `input`）。例如「按命中节点 label 长度优先短的」帮助用户先看到精确匹配。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref([])
const options = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      { value: 'hangzhou', label: '杭州', children: [{ value: 'xihu', label: '西湖' }] },
      { value: 'ningbo', label: '宁波', children: [{ value: 'haishu', label: '海曙' }] },
    ],
  },
  { value: 'jiangsu', label: '江苏', children: [{ value: 'nanjing', label: '南京' }] },
]

// 业务：客服工单只展示 8 条候选避免视觉过载，命中末级 label 短的优先
const showSearch = {
  limit: 8,
  sort: (a: { label: string }[], b: { label: string }[]) => a[a.length - 1].label.length - b[b.length - 1].label.length,
}
</script>

<template>
  <c-cascader v-model="value" :options="options" :show-search="showSearch" placeholder="搜地名（最多 8 条）" />
</template>
```

:::

## 异步加载

非叶子节点用 `isLeaf: false` 显式标记，配合 `loadData` 在展开时拉取 children；加载时显示旋转图标。

:::demo

```vue
<script setup lang="ts">
import { reactive, ref } from 'vue'

const value = ref([])
const options = reactive([
  { value: 'a', label: '根 A', isLeaf: false },
  { value: 'b', label: '根 B', isLeaf: false },
])

function loadData(path) {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      const target = path[path.length - 1]
      target.children = [
        { value: `${target.value}-1`, label: `${target.label} 子 1` },
        { value: `${target.value}-2`, label: `${target.label} 子 2` },
      ]
      target.isLeaf = undefined
      resolve()
    }, 800)
  })
}
</script>

<template>
  <c-cascader v-model="value" :options="options" :load-data="loadData" />
</template>
```

:::

## 空数据提示

`options` 为空时显示自定义文案；不传则取 ConfigProvider locale（默认中文「暂无数据」）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref([])
</script>

<template>
  <c-cascader v-model="value" :options="[]" not-found-content="当前角色没有可分配的部门" />
</template>
```

:::

## 校验状态

`status` 支持 `'error'` / `'warning'` / `'success'` / `'validating'`，置于 `<c-form-item>` 时会自动继承。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const v1 = ref(null)
const v2 = ref(null)
const v3 = ref(null)
const options = [{ value: 'a', label: 'A', children: [{ value: 'a1', label: 'A1' }] }]
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px; max-width: 300px">
    <c-cascader v-model="v1" :options="options" status="error" placeholder="error" />
    <c-cascader v-model="v2" :options="options" status="warning" placeholder="warning" />
    <c-cascader v-model="v3" :options="options" status="success" placeholder="success" />
  </div>
</template>
```

:::

## 关闭清除功能

锁定已选路径，避免误清除。常用于「填了就不能撤」的关键字段（如归属部门）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref(['zhejiang', 'hangzhou'])
const options = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [{ value: 'hangzhou', label: '杭州' }],
  },
]
</script>

<template>
  <c-cascader v-model="value" :options="options" :clearable="false" />
</template>
```

:::

## 弹出位置

`placement` 控制浮层四向起点，配合 `popup-append-to-body` 解决滚动容器内裁切。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const v1 = ref(null)
const v2 = ref(null)
const v3 = ref(null)
const v4 = ref(null)
const options = [{ value: 'a', label: 'A', children: [{ value: 'a1', label: 'A1' }] }]
</script>

<template>
  <div style="display: flex; gap: 12px; flex-wrap: wrap">
    <c-cascader v-model="v1" :options="options" placement="bottomLeft" placeholder="bottomLeft（默认）" />
    <c-cascader v-model="v2" :options="options" placement="bottomRight" placeholder="bottomRight" />
    <c-cascader v-model="v3" :options="options" placement="topLeft" placeholder="topLeft" />
    <c-cascader v-model="v4" :options="options" placement="topRight" placeholder="topRight" />
  </div>
</template>
```

:::

## 自定义展开图标

通过 `#expandIcon` 插槽替换默认的 `ChevronRight` 图标；`autoFocus` 让组件挂载后立即聚焦输入框，常用于「打开弹窗后第一个表单项」场景。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const v1 = ref(null)
const v2 = ref(null)
const options = [
  { value: 'a', label: 'A', children: [{ value: 'a1', label: 'A1' }] },
  { value: 'b', label: 'B', children: [{ value: 'b1', label: 'B1' }] },
]
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 12px; max-width: 300px">
    <c-cascader v-model="v1" :options="options" placeholder="自定义展开图标">
      <template #expandIcon><c-icon name="ArrowRight" /></template>
    </c-cascader>
    <c-cascader v-model="v2" :options="options" auto-focus placeholder="autoFocus 自动聚焦" />
  </div>
</template>
```

:::

## 多选

`multiple` 时叶子节点渲染 checkbox，勾选聚合写入；input wrap 展示 tag，点击标签的关闭按钮移除。`modelValue` 变 `CascaderValuePath[]`。

每条勾选路径都会单独返回，不会合并为父节点。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref([['zhejiang', 'hangzhou', 'xihu']])
const options = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      {
        value: 'hangzhou',
        label: '杭州',
        children: [
          { value: 'xihu', label: '西湖' },
          { value: 'binjiang', label: '滨江' },
        ],
      },
      { value: 'ningbo', label: '宁波', children: [{ value: 'haishu', label: '海曙' }] },
    ],
  },
]
</script>

<template>
  <c-cascader v-model="value" :options="options" multiple placeholder="多选城市" />
  <p style="margin-top: 8px">v-model: {{ value }}</p>
</template>
```

:::

## 折叠标签

多选超出 `max-tag-count` 时，多余 tag 折叠为「+N」摘要；`#max-tag-placeholder` slot 接 `{ omittedValues }` 可自定义折叠文案。常用于一行 input 容纳不下的勾选列表场景（如「批量推送地区」表单字段）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const cities = ref<Array<Array<string>>>([
  ['zhejiang', 'hangzhou', 'xihu'],
  ['zhejiang', 'hangzhou', 'binjiang'],
  ['zhejiang', 'ningbo', 'haishu'],
  ['jiangsu', 'nanjing', 'gulou'],
])
const options = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      {
        value: 'hangzhou',
        label: '杭州',
        children: [
          { value: 'xihu', label: '西湖' },
          { value: 'binjiang', label: '滨江' },
        ],
      },
      { value: 'ningbo', label: '宁波', children: [{ value: 'haishu', label: '海曙' }] },
    ],
  },
  {
    value: 'jiangsu',
    label: '江苏',
    children: [{ value: 'nanjing', label: '南京', children: [{ value: 'gulou', label: '鼓楼' }] }],
  },
]
</script>

<template>
  <c-cascader v-model="cities" :options="options" multiple :max-tag-count="2" placeholder="批量推送地区">
    <template #max-tag-placeholder="{ omittedValues }"> 还有 {{ omittedValues.length }} 个地区 </template>
  </c-cascader>
</template>
```

:::

## 截断标签文字

`max-tag-text-length` 限制单个 tag 显示的最大字符数，超出末尾以 `…` 截断。适合「行政区全名过长」「角色名缩写」等场景。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref([
  ['org', 'tech-platform-group-supply-chain'],
  ['org', 'customer-success-international-team'],
])
const options = [
  {
    value: 'org',
    label: '组织',
    children: [
      { value: 'tech-platform-group-supply-chain', label: '技术平台部供应链组' },
      { value: 'customer-success-international-team', label: '客户成功国际化小组' },
    ],
  },
]
</script>

<template>
  <c-cascader v-model="value" :options="options" multiple :max-tag-text-length="6" placeholder="选择团队" />
</template>
```

:::

## 自定义选项

`#option` slot 接 `{ option, path, index }`，替换列内每个 option 的 label 渲染区，可加图标、徽标、说明文字等。适合「显示部门 + 在编人数」「带状态点的地区列表」。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

interface Dept {
  value: string
  label: string
  staff?: number
  children?: Dept[]
}

const value = ref<string[] | null>(null)
const options: Dept[] = [
  {
    value: 'tech',
    label: '技术中心',
    staff: 320,
    children: [
      { value: 'frontend', label: '前端', staff: 28 },
      { value: 'backend', label: '后端', staff: 64 },
    ],
  },
  {
    value: 'sales',
    label: '销售中心',
    staff: 180,
    children: [{ value: 'enterprise', label: '企业销售', staff: 42 }],
  },
]
</script>

<template>
  <c-cascader v-model="value" :options="options" placeholder="选择部门">
    <template #option="{ option }">
      <span style="display: inline-flex; align-items: center; gap: 8px">
        <span>{{ option.label }}</span>
        <span v-if="option.staff" style="font-size: 12px; color: var(--ccui-color-text-tertiary)"
          >{{ option.staff }} 人</span
        >
      </span>
    </template>
  </c-cascader>
</template>
```

:::

## 自定义面板

`#popup` slot 包裹整个 popup 内容，scope 暴露 `default()` 用于渲染默认面板（列 / 搜索结果）。常用于在面板顶部追加标题 / 操作条、底部追加说明。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string[] | null>(null)
const options = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      { value: 'hangzhou', label: '杭州' },
      { value: 'ningbo', label: '宁波' },
    ],
  },
  { value: 'jiangsu', label: '江苏', children: [{ value: 'nanjing', label: '南京' }] },
]
</script>

<template>
  <c-cascader v-model="value" :options="options" placeholder="选择派送区域">
    <template #popup="{ default: defaultPopup }">
      <div
        style="padding: 8px 12px; border-bottom: 1px solid var(--ccui-color-border-secondary); font-size: 12px; color: var(--ccui-color-text-tertiary)"
      >
        派送区域影响时效与运费
      </div>
      <component :is="defaultPopup" />
    </template>
  </c-cascader>
</template>
```

:::

## 自定义搜索结果

`#search-option` 接 `{ option, path, query }`，控制搜索面板内每条结果的渲染。常配合 `query` 做命中关键字高亮。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref([])
const options = [
  {
    value: 'zhejiang',
    label: '浙江',
    children: [
      {
        value: 'hangzhou',
        label: '杭州',
        children: [
          { value: 'xihu', label: '西湖' },
          { value: 'binjiang', label: '滨江' },
        ],
      },
      { value: 'ningbo', label: '宁波', children: [{ value: 'haishu', label: '海曙' }] },
    ],
  },
  { value: 'jiangsu', label: '江苏', children: [{ value: 'nanjing', label: '南京' }] },
]

// 把 label 切成 [{ text, match }] 段；用 <mark> 渲染命中段、文本节点渲染其它段。
// 不要直接 v-html 拼字符串——一旦 label 是服务端返回的不可信值就会变 XSS。
function splitForHighlight(label: string, q: string) {
  if (!q) return [{ text: label, match: false }]
  const idx = label.indexOf(q)
  if (idx < 0) return [{ text: label, match: false }]
  return [
    { text: label.slice(0, idx), match: false },
    { text: q, match: true },
    { text: label.slice(idx + q.length), match: false },
  ]
}
</script>

<template>
  <c-cascader v-model="value" :options="options" show-search placeholder="输入「江」试试高亮">
    <template #search-option="{ path, query }">
      <span>
        <template v-for="(node, i) in path" :key="i">
          <span v-if="i > 0"> / </span>
          <template v-for="(seg, j) in splitForHighlight(node.label, query)" :key="j">
            <mark v-if="seg.match">{{ seg.text }}</mark>
            <template v-else>{{ seg.text }}</template>
          </template>
        </template>
      </span>
    </template>
  </c-cascader>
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
  <c-cascader v-model="value" :variant="variant" :options="opts" placeholder="请选择" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
const variant = ref('outlined')
const value = ref([])
const opts = [
  {
    label: '浙江',
    value: 'zj',
    children: [
      { label: '杭州', value: 'hz' },
      { label: '宁波', value: 'nb' },
    ],
  },
  { label: '江苏', value: 'js', children: [{ label: '南京', value: 'nj' }] },
]
</script>
```

:::

## API

### Props

| 属性名            | 说明                                                              | 类型                                                       | 默认值               |
| ----------------- | ----------------------------------------------------------------- | ---------------------------------------------------------- | -------------------- |
| modelValue        | 单选：路径数组；多选：路径数组的数组                              | `(string \| number)[] \| (string \| number)[][] \| null`   | —                    |
| options           | 数据源（递归 children）                                           | `CascaderOption[]`                                         | `[]`                 |
| fieldNames        | 字段名映射                                                        | `{ label?, value?, children?, disabled? }`                 | `{}`                 |
| placeholder       | 占位文案                                                          | `string`                                                   | `请选择`             |
| separator         | 默认 displayRender 的拼接符                                       | `string`                                                   | `' / '`              |
| displayRender     | 自定义路径展示                                                    | `(labels, selectedOptions) => string`                      | —                    |
| changeOnSelect    | 中间节点也可选并提交                                              | `boolean`                                                  | `false`              |
| disabled          | 是否禁用                                                          | `boolean`                                                  | `false`              |
| clearable         | 是否显示清除按钮                                                  | `boolean`                                                  | `true`               |
| size              | 输入框尺寸                                                        | `xs / sm / md / lg / xl`                                   | `'default'`          |
| status            | 校验状态；置于 `FormItem` 时自动继承                              | `'' \| 'error' \| 'warning' \| ...`                        | `''`                 |
| placement         | 浮层方位                                                          | `'bottomLeft' \| 'bottomRight' \| 'topLeft' \| 'topRight'` | `'bottomLeft'`       |
| popupClassName    | 浮层根元素自定义 class                                            | `string`                                                   | —                    |
| popupAppendToBody | 是否把浮层 Teleport 到 `document.body`                            | `boolean`                                                  | `false`              |
| getPopupContainer | 自定义浮层挂载点                                                  | `(trigger: HTMLElement \| null) => HTMLElement \| null`    | —                    |
| autoFocus         | 挂载后自动 focus 输入框                                           | `boolean`                                                  | `false`              |
| inputReadOnly     | 输入框只读                                                        | `boolean`                                                  | `true`               |
| transitionName    | 浮层过渡名                                                        | `string`                                                   | `ccui-cascader-fade` |
| expandIcon        | 非叶子节点的展开图标                                              | `string \| VNode`                                          | —                    |
| notFoundContent   | 空数据文案                                                        | `string`                                                   | `暂无数据`           |
| expandTrigger     | 列展开触发方式                                                    | `'click' \| 'hover'`                                       | `'click'`            |
| multiple          | 多选模式，modelValue 类型变为路径数组的数组                       | `boolean`                                                  | `false`              |
| maxTagCount       | 多选时 tag 最多显示数，超出折叠为「+N」摘要；0 表示不折叠         | `number`                                                   | `0`                  |
| maxTagTextLength  | 单个 tag 显示的最大字符数，超出末尾以 `…` 截断；0 不截断          | `number`                                                   | `0`                  |
| showSearch        | 启用搜索；对象形态支持 `filter` / `sort` / `limit`（默认 50）     | `boolean \| { filter?, sort?, limit? }`                    | `false`              |
| loadData          | 异步加载非叶子 children；option 用 `isLeaf:false` 显式标记        | `(path: CascaderOption[]) => Promise<void> \| void`        | —                    |
| classNames        | 为指定区域添加类名，可用区域为 `root`、`inputWrap`、`popup`       | `Partial<Record<区域名, string>>`                          | —                    |
| styles            | 设置与 `classNames` 相同区域的内联样式                            | `Partial<Record<区域名, CSSProperties>>`                   | —                    |
| ui                | 为指定区域添加类名，可用区域为 `root`、`input`、`popup`、`option` | `Partial<Record<区域名, string>>`                          | —                    |
| unstyled          | 是否移除默认外观                                                  | `boolean`                                                  | `false`              |

### Events

| 事件名               | 说明                               | 回调参数                                     |
| -------------------- | ---------------------------------- | -------------------------------------------- |
| update:modelValue    | 路径提交或清除时                   | `(value: (string \| number)[] \| null)`      |
| change               | 路径提交或清除时（带原始节点路径） | `(value, selectedOptions: CascaderOption[])` |
| popup-visible-change | 浮层打开 / 关闭时                  | `(open: boolean)`                            |
| focus                | 输入框聚焦                         | —                                            |
| blur                 | 输入框失焦                         | —                                            |

### Slots

| 插槽名              | 说明                                            | 作用域参数                               |
| ------------------- | ----------------------------------------------- | ---------------------------------------- |
| option              | 自定义列内 option 渲染                          | `{ option, path, index }`                |
| popup               | 包裹整个浮层内容；调用 `default()` 渲染默认面板 | `{ default: () => VNode }`               |
| search-option       | 自定义搜索结果项渲染                            | `{ option, path, query }`                |
| max-tag-placeholder | 多选 `maxTagCount` 折叠摘要 tag 内容            | `{ omittedValues: CascaderValuePath[] }` |
| expandIcon          | 非叶子节点展开箭头                              | `{ item, level }`                        |
| suffixIcon          | 输入框后缀图标                                  | —                                        |
| clearIcon           | 清除按钮图标                                    | —                                        |
| removeIcon          | 多选 tag 删除图标                               | —                                        |

### Types

#### 顶层常量

以下常量可从 `@vaebe/ccui` 导入。当前组件不支持通过 `showCheckedStrategy` 切换返回策略。

```ts
import { CASCADER_SHOW_CHILD, CASCADER_SHOW_PARENT } from '@vaebe/ccui'

// CASCADER_SHOW_CHILD === 'SHOW_CHILD'
// CASCADER_SHOW_PARENT === 'SHOW_PARENT'
```

| 常量                 | 说明                                                             |
| -------------------- | ---------------------------------------------------------------- |
| CASCADER_SHOW_CHILD  | `showCheckedStrategy` 取值：只输出最末级叶子节点（默认）         |
| CASCADER_SHOW_PARENT | `showCheckedStrategy` 取值：父节点全部子节点都选中时只输出父节点 |
