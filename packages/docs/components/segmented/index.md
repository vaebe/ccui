# Segmented 分段控制器

在两个或多个互斥选项之间切换，比 Radio 更紧凑。

## 基本使用

`options` 是字符串 / 数字数组，`v-model` 绑定当前选中值。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const v = ref('Daily')
</script>

<template>
  <c-segmented v-model="v" :options="['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly']" />
  <p style="margin-top: 8px; color: var(--ccui-color-text-secondary)">当前：{{ v }}</p>
</template>
```

:::

## 用对象选项

`options` 元素也可以是 `{ label, value, disabled, icon }`。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const v = ref('list')
</script>

<template>
  <c-segmented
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
  <c-flex vertical :gap="12">
    <c-segmented size="sm" :options="['Daily', 'Weekly', 'Monthly']" model-value="Daily" />
    <c-segmented :options="['Daily', 'Weekly', 'Monthly']" model-value="Daily" />
    <c-segmented size="lg" :options="['Daily', 'Weekly', 'Monthly']" model-value="Daily" />
  </c-flex>
</template>
```

:::

## 块级宽度

`block` 让组件横向占满父容器。

:::demo

```vue
<template>
  <c-segmented block :options="['Map', 'Transit', 'Satellite']" model-value="Map" />
</template>
```

:::

## 禁用整组

`disabled` 让所有选项不可点。

:::demo

```vue
<template>
  <c-segmented disabled :options="['Map', 'Transit', 'Satellite']" model-value="Map" />
</template>
```

:::

## 监听变化

`change` 事件返回新值，可联动其他组件。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const v = ref('all')
const log = ref('（无）')

function onChange(val) {
  log.value = val
}
</script>

<template>
  <c-segmented v-model="v" :options="['all', 'todo', 'done']" @change="onChange" />
  <p style="margin-top: 8px; color: var(--ccui-color-text-secondary)">最近 change：{{ log }}</p>
</template>
```

:::

## 数字选项值

`options` 元素是数字时，`v-model` 也按数字类型回传，适合评分 / 年龄段 / 分页大小等枚举数值。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const pageSize = ref(20)
</script>

<template>
  <c-segmented v-model="pageSize" :options="[10, 20, 50, 100]" />
  <p style="margin-top: 8px; color: var(--ccui-color-text-secondary)">
    每页 {{ pageSize }} 条（typeof = {{ typeof pageSize }}）
  </p>
</template>
```

:::

## 图标选项

`icon` 接 CSS class（与 Button 的 `icon` prop 同源），渲染在 label 文字前。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const view = ref('list')
</script>

<template>
  <c-segmented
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

## 自定义选项

默认插槽接收 `{ option }` scope，可以完全接管单项的渲染——头像 + 文字 + 副标题等组合，适合用户切换 / 团队切换场景。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const member = ref('alice')

const members = [
  { value: 'alice', label: 'Alice', avatar: 'A', color: 'var(--ccui-primary)' },
  { value: 'bob', label: 'Bob', avatar: 'B', color: 'var(--ccui-success)' },
  { value: 'carol', label: 'Carol', avatar: 'C', color: 'var(--ccui-warning)' },
]
</script>

<template>
  <c-segmented v-model="member" :options="members">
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
  </c-segmented>
</template>
```

:::

## 单项禁用

把禁用粒度下沉到 option：仅特定值不可点，其余可点。注意与整组 `disabled` 互不冲突。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const level = ref('basic')
</script>

<template>
  <c-segmented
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

## API

### Props

| 属性名     | 说明                                                                             | 类型                                                                     | 默认值     |
| ---------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ---------- |
| modelValue | 选中值，支持 `v-model`                                                           | `string \| number`                                                       | `''`       |
| options    | 选项列表                                                                         | `(SegmentedOption \| string \| number)[]`                                | `[]`       |
| block      | 撑满父容器                                                                       | `boolean`                                                                | `false`    |
| disabled   | 整组禁用                                                                         | `boolean`                                                                | `false`    |
| size       | 尺寸                                                                             | `xs` \| `sm` \| `md` \| `lg` \| `xl` \| `'small' \| 'middle' \| 'large'` | `'middle'` |
| ui         | 为指定区域添加类名，可用区域为 `root`、`group`、`item`、`input`、`label`、`icon` | `Partial<Record<区域名, string>>`                                        | —          |
| unstyled   | 是否移除默认外观                                                                 | `boolean`                                                                | `false`    |

### Events

| 事件名 | 说明       | 回调参数                    |
| ------ | ---------- | --------------------------- |
| change | 切换时触发 | `(value: string \| number)` |

### Types

#### SegmentedOption

| 字段     | 说明              | 类型               |
| -------- | ----------------- | ------------------ |
| label    | 显示文字          | `string`           |
| value    | 必填，选中值      | `string \| number` |
| disabled | 单项禁用          | `boolean`          |
| icon     | 自定义 icon class | `string`           |
