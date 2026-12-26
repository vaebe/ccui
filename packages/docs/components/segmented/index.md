# CcSegmented 分段控制器

在两个或多个互斥选项之间切换，比 CcRadio 更紧凑。

## 何时使用

- 视图切换（日 / 周 / 月）。
- 在多种相同类型的视图 / 数据集间切换。

## 基本使用

`options` 是字符串 / 数字数组，`v-model` 绑定当前选中值。

:::demo

```vue
<script setup>
import { ref } from 'vue'

const v = ref('Daily')
</script>

<template>
  <cc-segmented v-model="v" :options="['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly']" />
  <p style="margin-top: 8px; color: var(--ccui-color-text-secondary)">当前：{{ v }}</p>
</template>
```

:::

## 用对象选项

`options` 元素也可以是 `{ label, value, disabled, icon }`。

:::demo

```vue
<script setup>
import { ref } from 'vue'

const v = ref('list')
</script>

<template>
  <cc-segmented
    v-model="v"
    :options="[
      { label: '列表', value: 'list' },
      { label: '看板', value: 'kanban' },
      { label: '日历', value: 'calendar', disabled: true },
    ]"
  />
</template>
```

:::

## 不同尺寸

`size` 支持 `xs`、`sm`、`md`、`lg` 和 `xl`。

:::demo

```vue
<template>
  <cc-segmented size="sm" :options="['Daily', 'Weekly', 'Monthly']" model-value="Daily" />
  <br /><br />
  <cc-segmented :options="['Daily', 'Weekly', 'Monthly']" model-value="Daily" />
  <br /><br />
  <cc-segmented size="lg" :options="['Daily', 'Weekly', 'Monthly']" model-value="Daily" />
</template>
```

:::

## 块级宽度

`block` 让组件横向占满父容器。

:::demo

```vue
<template>
  <cc-segmented block :options="['Map', 'Transit', 'Satellite']" model-value="Map" />
</template>
```

:::

## 禁用整组

`disabled` 让所有选项不可点。

:::demo

```vue
<template>
  <cc-segmented disabled :options="['Map', 'Transit', 'Satellite']" model-value="Map" />
</template>
```

:::

## 监听变化

`change` 事件返回新值，可联动其他组件。

:::demo

```vue
<script setup>
import { ref } from 'vue'

const v = ref('all')
const log = ref('（无）')

function onChange(val) {
  log.value = val
}
</script>

<template>
  <cc-segmented v-model="v" :options="['all', 'todo', 'done']" @change="onChange" />
  <p style="margin-top: 8px; color: var(--ccui-color-text-secondary)">最近 change：{{ log }}</p>
</template>
```

:::

## 数字 value

`options` 元素是数字时，`v-model` 也按数字类型回传，适合评分 / 年龄段 / 分页大小等枚举数值。

:::demo

```vue
<script setup>
import { ref } from 'vue'

const pageSize = ref(20)
</script>

<template>
  <cc-segmented v-model="pageSize" :options="[10, 20, 50, 100]" />
  <p style="margin-top: 8px; color: var(--ccui-color-text-secondary)">
    每页 {{ pageSize }} 条（typeof = {{ typeof pageSize }}）
  </p>
</template>
```

:::

## 带 icon 选项

`icon` 接 CSS class（与 Button 的 `icon` prop 同源），渲染在 label 文字前。

:::demo

```vue
<script setup>
import { ref } from 'vue'

const view = ref('list')
</script>

<template>
  <cc-segmented
    v-model="view"
    :options="[
      { label: '列表', value: 'list', icon: 'icon-menu' },
      { label: '看板', value: 'kanban', icon: 'icon-grid' },
      { label: '日历', value: 'calendar', icon: 'icon-calendar' },
    ]"
  />
</template>
```

:::

## 自定义渲染（default slot）

默认插槽接收 `{ option }` scope，可以完全接管单项的渲染——头像 + 文字 + 副标题等组合，适合用户切换 / 团队切换场景。

:::demo

```vue
<script setup>
import { ref } from 'vue'

const member = ref('alice')

const members = [
  { value: 'alice', label: 'Alice', avatar: 'A', color: '#1677ff' },
  { value: 'bob', label: 'Bob', avatar: 'B', color: '#52c41a' },
  { value: 'carol', label: 'Carol', avatar: 'C', color: '#fa8c16' },
]
</script>

<template>
  <cc-segmented v-model="member" :options="members">
    <template #default="{ option }">
      <div style="display: flex; align-items: center; gap: 6px; padding: 2px 4px">
        <span
          :style="{
            width: '20px',
            height: '20px',
            borderRadius: '50%',
            background: option.color,
            color: 'var(--ccui-color-text-light-solid)',
            fontSize: '12px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }"
        >
          {{ option.avatar }}
        </span>
        <span>{{ option.label }}</span>
      </div>
    </template>
  </cc-segmented>
</template>
```

:::

## 单项禁用

把禁用粒度下沉到 option：仅特定值不可点，其余可点。注意与整组 `disabled` 互不冲突。

:::demo

```vue
<script setup>
import { ref } from 'vue'

const level = ref('basic')
</script>

<template>
  <cc-segmented
    v-model="level"
    :options="[
      { label: '免费版', value: 'basic' },
      { label: '专业版', value: 'pro' },
      { label: '企业版（需联系销售）', value: 'enterprise', disabled: true },
    ]"
  />
</template>
```

:::

## 视图切换业务

最典型用法：切换视图模式联动主区域渲染逻辑。这里用文本占位代表实际的列表 / 看板 / 图表组件。

:::demo

```vue
<script setup>
import { ref } from 'vue'

const view = ref('list')
</script>

<template>
  <cc-segmented v-model="view" :options="['list', 'kanban', 'chart']" style="margin-bottom: 12px" />
  <div
    style="
      background: var(--ccui-area);
      border: 1px dashed var(--ccui-color-border);
      border-radius: 6px;
      padding: 24px;
      min-height: 80px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--ccui-color-text-secondary);
    "
  >
    <span v-if="view === 'list'">📋 列表视图占位</span>
    <span v-else-if="view === 'kanban'">🗂️ 看板视图占位</span>
    <span v-else>📊 图表视图占位</span>
  </div>
</template>
```

:::

## API

### Props

| 参数       | 类型                                                                     | 默认值     | 说明                   |
| ---------- | ------------------------------------------------------------------------ | ---------- | ---------------------- |
| modelValue | `string \| number`                                                       | `''`       | 选中值，支持 `v-model` |
| options    | `(SegmentedOption \| string \| number)[]`                                | `[]`       | 选项列表               |
| block      | boolean                                                                  | `false`    | 撑满父容器             |
| disabled   | boolean                                                                  | `false`    | 整组禁用               |
| size       | `xs` \| `sm` \| `md` \| `lg` \| `xl` \| `'small' \| 'middle' \| 'large'` | `'middle'` | 尺寸                   |

### 键盘与无障碍

组件使用原生单选组语义：Tab 进入当前选项，方向键切换到相邻可用选项，Home / End 跳转到首个 / 最后一个可用选项。请通过可见标签或 `aria-label` 为整组提供名称。

### SegmentedOption

| 字段     | 类型               | 说明              |
| -------- | ------------------ | ----------------- |
| label    | string             | 显示文字          |
| value    | `string \| number` | 必填，选中值      |
| disabled | boolean            | 单项禁用          |
| icon     | string             | 自定义 icon class |

### Events

| 事件名 | 回调签名                    | 说明       |
| ------ | --------------------------- | ---------- |
| change | `(value: string \| number)` | 切换时触发 |

## 键盘与样式定制

方向键切换选项，Home 和 End 分别跳到第一个和最后一个可选项。支持 `ui.root`、`ui.group`、`ui.item`、`ui.input`、`ui.label` 和 `ui.icon`。可用 `--ccui-segmented-selected` 修改选中背景。

`size` 支持 `xs`、`sm`、`md`、`lg` 和 `xl`，默认使用中号。根节点可直接传 `class`。设置 `unstyled` 可关闭默认配色和装饰，保留布局、交互和键盘焦点。
