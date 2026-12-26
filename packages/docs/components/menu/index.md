# Menu 导航菜单

展示页面导航，支持多级菜单、分组和选中状态。

## 基本使用

通过 `items` 提供导航项，每项的 `key` 在整棵菜单树中必须唯一。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const selectedKeys = ref(['mail'])

const items = [
  { key: 'mail', label: '邮件', icon: 'i-mail' },
  { key: 'app', label: '应用', icon: 'i-appstore' },
  { key: 'disabled', label: '禁用项', disabled: true },
]
</script>

<template>
  <c-menu v-model:selected-keys="selectedKeys" mode="horizontal" :items="items" />
</template>
```

:::

## 内联子菜单

将 `mode` 设为 `inline`，在当前菜单中展开子项。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const selectedKeys = ref(['1'])
const openKeys = ref(['sub1'])

const items = [
  {
    key: 'sub1',
    label: '导航一',
    type: 'submenu',
    children: [
      { key: '1', label: '选项一' },
      { key: '2', label: '选项二' },
    ],
  },
  {
    key: 'sub2',
    label: '导航二',
    type: 'submenu',
    children: [
      { key: '3', label: '选项三' },
      { key: '4', label: '危险操作', danger: true },
    ],
  },
]
</script>

<template>
  <c-menu
    v-model:selected-keys="selectedKeys"
    v-model:open-keys="openKeys"
    mode="inline"
    style="width: 256px"
    :items="items"
  />
</template>
```

:::

## 默认展开与默认选中

适合只需要初始化状态的场景，后续由组件内部状态维护。需要由业务状态接管时，使用 `v-model:selected-keys` 和 `v-model:open-keys`。

:::demo

```vue
<template>
  <c-menu
    mode="inline"
    style="width: 256px"
    :default-selected-keys="['dashboard']"
    :default-open-keys="['workbench']"
    :items="[
      {
        key: 'workbench',
        label: '工作台',
        children: [
          { key: 'dashboard', label: '仪表盘' },
          { key: 'analysis', label: '分析页' },
        ],
      },
    ]"
  />
</template>
```

:::

## 多选菜单

设置 `multiple` 后，可同时选中多个菜单项。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const selectedKeys = ref(['read'])

const items = [
  { key: 'read', label: '只读权限' },
  { key: 'write', label: '写入权限' },
  { key: 'admin', label: '管理员权限', danger: true },
]
</script>

<template>
  <c-menu v-model:selected-keys="selectedKeys" multiple :items="items" />
</template>
```

:::

## 分组、分割线和额外内容

通过菜单项的 `type` 区分分组和分割线。

:::demo

```vue
<template>
  <c-menu
    style="width: 256px"
    :items="[
      {
        key: 'group-basic',
        type: 'group',
        label: '常用',
        children: [
          { key: 'profile', label: '个人资料', extra: 'Ctrl+P' },
          { key: 'settings', label: '设置' },
        ],
      },
      { key: 'divider-1', type: 'divider' },
      { key: 'logout', label: '退出登录', danger: true },
    ]"
  />
</template>
```

:::

## 暗色主题和收起

侧边栏收起时，用紧凑模式展示菜单。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const collapsed = ref(false)

const items = [
  { key: 'home', label: '首页', icon: 'i-home' },
  {
    key: 'system',
    label: '系统',
    icon: 'i-setting',
    children: [
      { key: 'users', label: '用户' },
      { key: 'roles', label: '角色' },
    ],
  },
]
</script>

<template>
  <c-flex vertical :gap="12">
    <c-button :aria-expanded="!collapsed" @click="collapsed = !collapsed">{{
      collapsed ? '展开菜单' : '收起菜单'
    }}</c-button>
    <c-menu theme="dark" mode="inline" :inline-collapsed="collapsed" :default-open-keys="['system']" :items="items" />
  </c-flex>
</template>
```

:::

## 路由跳转与悬停行为

- Menu 不绑定特定 Router，也没有 `href` / `to` prop；导航请在 `click` 事件中调用项目 Router。`label` 用于展示内容，不建议嵌套可交互链接；禁用项会阻止 label 内原生链接或 RouterLink 的导航与冒泡。
- `triggerSubMenuAction="hover"` 没有延迟配置：非 inline 模式在指针进入/离开时立即展开或收起，inline 模式进入后保持展开。需要延时策略时由业务层控制 `openKeys`。

## API

### Props

| 属性名               | 说明                                                           | 类型                                 | 默认值      |
| -------------------- | -------------------------------------------------------------- | ------------------------------------ | ----------- |
| mode                 | 菜单类型                                                       | `vertical` / `horizontal` / `inline` | `vertical`  |
| theme                | 主题                                                           | `light` / `dark`                     | `light`     |
| items                | 菜单数据                                                       | `MenuItem[]`                         | `[]`        |
| selectedKeys         | 当前选中的菜单项，支持 `v-model:selected-keys`                 | `(string \| number)[]`               | `[]`        |
| defaultSelectedKeys  | 默认选中的菜单项                                               | `(string \| number)[]`               | `[]`        |
| openKeys             | 当前展开的子菜单，支持 `v-model:open-keys`                     | `(string \| number)[]`               | `[]`        |
| defaultOpenKeys      | 默认展开的子菜单                                               | `(string \| number)[]`               | `[]`        |
| inlineIndent         | inline 模式下每级缩进                                          | `number`                             | `24`        |
| collapsed            | 收起菜单，保留兼容属性                                         | `boolean`                            | `false`     |
| inlineCollapsed      | inline 模式收起状态，优先级高于 `collapsed`                    | `boolean`                            | `undefined` |
| multiple             | 是否允许多选                                                   | `boolean`                            | `false`     |
| selectable           | 是否允许选中菜单项                                             | `boolean`                            | `true`      |
| disabled             | 是否禁用整个菜单                                               | `boolean`                            | `false`     |
| accordion            | 是否只展开一个顶层子菜单                                       | `boolean`                            | `false`     |
| forceSubMenuRender   | 是否强制渲染未展开的子菜单 DOM                                 | `boolean`                            | `false`     |
| triggerSubMenuAction | 子菜单展开触发方式                                             | `click` / `hover`                    | `click`     |
| ui                   | 为指定区域添加类名，可用区域为 `root`、`item`、`label`、`icon` | `Partial<Record<区域名, string>>`    | —           |
| unstyled             | 是否移除默认外观                                               | `boolean`                            | `false`     |

### Events

| 事件名              | 说明                                     | 回调参数                         |
| ------------------- | ---------------------------------------- | -------------------------------- |
| update:selectedKeys | 选中项变化，用于 `v-model:selected-keys` | `(selectedKeys)`                 |
| update:openKeys     | 展开项变化，用于 `v-model:open-keys`     | `(openKeys)`                     |
| click               | 点击菜单项                               | `(info: MenuInfo)`               |
| select              | 选中菜单项                               | `(info: MenuInfo)`               |
| deselect            | 多选模式下取消选中                       | `(info: MenuInfo)`               |
| open-change         | 子菜单展开状态变化                       | `(openKeys, info: MenuOpenInfo)` |

Vue 会把模板中的 `@open-change` 与 JSX/渲染函数中的 `onOpenChange` 归一到同一事件监听器；一次展开变化只调用一次处理函数。

### Types

#### MenuItem

各菜单项类型通过 `items.type` 区分：

| `type`      | 形状                                                                 | 说明                     |
| ----------- | -------------------------------------------------------------------- | ------------------------ |
| `'item'`    | `{ key, label, icon? }`                                              | 普通菜单项（默认）       |
| `'submenu'` | `{ key, label, type: 'submenu' \| undefined, children: MenuItem[] }` | 含 `children` 即为子菜单 |
| `'group'`   | `{ key, label, type: 'group', children: MenuItem[] }`                | 分组容器（不可点）       |
| `'divider'` | `{ key, type: 'divider' }`                                           | 分割线                   |

`type` 字段缺省时自动推断：有 `children` 视为 `'submenu'`，无 `children` 视为 `'item'`。
整棵 `items` 树中的 `String(key)` 必须唯一；因此数字 `1` 与字符串 `'1'` 也视为冲突。开发环境会报告重复 key，键盘查找确定性使用首个声明项。

```ts
interface MenuItem {
  // 全树 String(key) 唯一；1 与 '1' 不可并存。
  key: string | number
  label?: VNodeChild
  title?: string
  icon?: string
  disabled?: boolean
  danger?: boolean
  extra?: VNodeChild
  type?: 'item' | 'submenu' | 'group' | 'divider'
  children?: MenuItem[]
}
```
