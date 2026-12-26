# Dropdown 下拉菜单

把编辑、复制、删除等操作收进同一个菜单，适合表格行、卡片或工具栏中的「更多操作」。

## 基本使用

将菜单项传给 `items`，在默认插槽中放入触发按钮。将鼠标悬停在「更多操作」上即可打开菜单。

:::demo

```vue
<template>
  <c-dropdown
    :items="[
      { key: '1', label: '编辑' },
      { key: '2', label: '复制' },
      { key: '3', label: '删除', danger: true, divided: true },
    ]"
  >
    <c-button icon-position="end">
      更多操作
      <template #icon><c-icon name="ChevronDown" :size="16" /></template>
    </c-button>
  </c-dropdown>
</template>
```

:::

## 触发方式

默认悬停打开菜单。将 `trigger` 设为 `click` 可改为点击打开，设为 `contextmenu` 可在右键点击时打开。

:::demo

```vue
<template>
  <c-space wrap>
    <c-dropdown trigger="hover" :items="[{ key: '1', label: '悬停显示' }]">
      <c-button>悬停打开</c-button>
    </c-dropdown>
    <c-dropdown trigger="click" :items="[{ key: '1', label: '点击显示' }]">
      <c-button>点击打开</c-button>
    </c-dropdown>
    <c-dropdown trigger="contextmenu" :items="[{ key: '1', label: '右键菜单' }]">
      <c-button>右键打开</c-button>
    </c-dropdown>
  </c-space>
</template>
```

:::

## 禁用与危险操作

用 `disabled` 禁用暂不可用的操作。删除等危险操作可设置 `danger`，并用 `divided` 在上方添加分隔线。

:::demo

```vue
<template>
  <c-dropdown
    :items="[
      { key: '1', label: '查看' },
      { key: '2', label: '编辑（禁用）', disabled: true },
      { key: '3', label: '导出' },
      { key: '4', label: '删除', danger: true, divided: true },
    ]"
  >
    <c-button>操作</c-button>
  </c-dropdown>
</template>
```

:::

## 监听选择

选择菜单项后，`select` 事件会传出完整的菜单项。可根据 `key` 执行对应操作。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const last = ref('未选择')

function onSelect(item: { key: string | number; label?: string }) {
  last.value = `${item.label}（key=${item.key}）`
}
</script>

<template>
  <c-dropdown
    :items="[
      { key: 'a', label: '选项 A' },
      { key: 'b', label: '选项 B' },
      { key: 'c', label: '选项 C' },
    ]"
    @select="onSelect"
  >
    <c-button>请选择</c-button>
  </c-dropdown>
  <p style="margin-top: 12px">最近选中：{{ last }}</p>
</template>
```

:::

## 弹出位置

通过 `placement` 设置菜单相对按钮的位置。默认值 `bottom-start` 表示在按钮下方沿起始边对齐。

:::demo

```vue
<template>
  <c-space wrap>
    <c-dropdown placement="top-start" :items="[{ key: '1', label: '弹向上方' }]">
      <c-button>top-start</c-button>
    </c-dropdown>
    <c-dropdown placement="bottom-end" :items="[{ key: '1', label: '右下对齐' }]">
      <c-button>bottom-end</c-button>
    </c-dropdown>
    <c-dropdown placement="right-start" :items="[{ key: '1', label: '弹向右侧' }]">
      <c-button>right-start</c-button>
    </c-dropdown>
  </c-space>
</template>
```

:::

## 受控模式

用 `v-model:visible` 控制菜单的显示状态。外部按钮和菜单触发器共享同一个状态。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const visible = ref(false)
</script>

<template>
  <c-space wrap>
    <c-button @click="visible = !visible">外部按钮：{{ visible ? '关闭' : '打开' }}</c-button>
    <c-dropdown
      v-model:visible="visible"
      trigger="click"
      :items="[
        { key: '1', label: '复制链接' },
        { key: '2', label: '下载文件' },
      ]"
    >
      <c-button>操作菜单</c-button>
    </c-dropdown>
  </c-space>
</template>
```

:::

## 自定义菜单

使用 `menu` 插槽替换菜单内容。调用 `select` 会触发选择事件，并根据 `hideOnClick` 决定是否关闭菜单。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const format = ref('PDF')
const formats = ['PDF', 'Markdown', 'HTML']
</script>

<template>
  <c-dropdown trigger="click" @select="(item) => (format = String(item.key))">
    <c-button icon-position="end">
      导出为 {{ format }}
      <template #icon><c-icon name="ChevronDown" :size="16" /></template>
    </c-button>
    <template #menu="{ select }">
      <li v-for="name in formats" :key="name" role="none">
        <c-button role="menuitem" type="text" block @click="select({ key: name, label: name })">
          {{ name }}
        </c-button>
      </li>
    </template>
  </c-dropdown>
</template>
```

:::

## API

### Props

| 属性名      | 说明                                                                    | 类型                                  | 默认值           |
| ----------- | ----------------------------------------------------------------------- | ------------------------------------- | ---------------- |
| items       | 菜单项列表                                                              | `DropdownItem[]`                      | `[]`             |
| trigger     | 触发方式                                                                | `'hover' \| 'click' \| 'contextmenu'` | `'hover'`        |
| placement   | 弹出方位（与 Popover 一致）                                             | `PopoverPlacement`                    | `'bottom-start'` |
| disabled    | 禁用整个下拉                                                            | `boolean`                             | `false`          |
| visible     | 受控显示状态，支持 `v-model:visible`                                    | `boolean`                             | `undefined`      |
| hideOnClick | 点击菜单项后是否自动收起                                                | `boolean`                             | `true`           |
| width       | 菜单宽度，数字按 px 计算                                                | `number \| string`                    | `''`             |
| teleported  | 是否将浮层挂载到 `body`。浮层继承触发器所在区域的主题、方向和动效设置   | `boolean`                             | `true`           |
| ui          | 区域名可选 `root`、`trigger`、`popper`、`menu`、`item`、`icon`、`label` | `Partial<Record<区域名, string>>`     | —                |
| unstyled    | 是否移除默认外观                                                        | `boolean`                             | `false`          |

### Events

| 事件名         | 说明                 | 回调参数               |
| -------------- | -------------------- | ---------------------- |
| select         | 选择可用菜单项时触发 | `(item: DropdownItem)` |
| update:visible | 弹层显示状态变化     | `(visible: boolean)`   |
| visible-change | 同 `update:visible`  | `(visible: boolean)`   |

### Slots

| 插槽名  | 说明                                         | 作用域参数   |
| ------- | -------------------------------------------- | ------------ |
| default | 触发器                                       | —            |
| menu    | 替换默认菜单。调用 `select(item)` 选择菜单项 | `{ select }` |

### Types

#### DropdownItem

| 字段     | 说明                                      | 类型               |
| -------- | ----------------------------------------- | ------------------ |
| key      | 唯一标识                                  | `string \| number` |
| label    | 显示文本                                  | `string`           |
| icon     | 菜单项图标的 CSS 类名，不接受内置图标名称 | `string`           |
| disabled | 是否禁用                                  | `boolean`          |
| divided  | 在该项上方加分隔线                        | `boolean`          |
| danger   | 是否使用危险操作样式                      | `boolean`          |
