# Layout 布局

使用页头、侧边栏、内容区和页脚搭建页面布局。

## 基本使用

最简的"上中下"结构。

:::demo

```vue
<template>
  <c-layout style="min-height: 240px">
    <c-layout-header style="background: var(--ccui-primary); color: var(--ccui-on-primary)">Header</c-layout-header>
    <c-layout-content style="padding: 24px; background: var(--ccui-surface)">Content</c-layout-content>
    <c-layout-footer style="text-align: center">Footer</c-layout-footer>
  </c-layout>
</template>
```

:::

## 含侧边栏

`<c-layout-sider>` 直接放在 `<c-layout>` 第一位作为左栏。

:::demo

```vue
<template>
  <c-layout style="min-height: 240px">
    <c-layout-sider style="background: var(--ccui-selected); color: var(--ccui-text); padding: 12px">
      Sider
    </c-layout-sider>
    <c-layout>
      <c-layout-header style="background: var(--ccui-primary); color: var(--ccui-on-primary)">Header</c-layout-header>
      <c-layout-content style="padding: 24px">Main</c-layout-content>
      <c-layout-footer style="text-align: center">Footer</c-layout-footer>
    </c-layout>
  </c-layout>
</template>
```

:::

## 可折叠侧边栏

`collapsible` 在底部加上一个折叠按钮；用 `v-model:collapsed` 双向同步状态。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const collapsed = ref(false)
</script>

<template>
  <c-layout style="min-height: 280px">
    <c-layout-sider
      v-model:collapsed="collapsed"
      collapsible
      style="background: var(--ccui-selected); color: var(--ccui-text); padding: 12px"
    >
      Sider menu
    </c-layout-sider>
    <c-layout>
      <c-layout-header style="background: var(--ccui-primary)" />
      <c-layout-content style="padding: 24px"> 当前 collapsed = {{ collapsed }} </c-layout-content>
    </c-layout>
  </c-layout>
</template>
```

:::

## 自定义宽度

`width` 设置展开宽度，`collapsedWidth` 设置折叠后的宽度。

:::demo

```vue
<template>
  <c-layout style="min-height: 240px">
    <c-layout-sider
      :width="240"
      :collapsed-width="60"
      collapsible
      :default-collapsed="true"
      style="background: var(--ccui-selected); color: var(--ccui-text); padding: 12px"
    >
      <p>展开 240，折叠 60</p>
    </c-layout-sider>
    <c-layout-content style="padding: 24px">主体</c-layout-content>
  </c-layout>
</template>
```

:::

## 浅色侧边栏

`theme="light"` 用浅色背景的 sider，更适合品牌色顶栏 + 白色侧栏的搭配。

:::demo

```vue
<template>
  <c-layout style="min-height: 240px">
    <c-layout-sider
      theme="light"
      style="border-inline-end: 1px solid var(--ccui-color-border-secondary); padding: 12px"
    >
      浅色 Sider
    </c-layout-sider>
    <c-layout>
      <c-layout-header
        style="background: var(--ccui-color-bg-container); border-bottom: 1px solid var(--ccui-color-border-secondary); color: var(--ccui-color-text)"
      >
        Header
      </c-layout-header>
      <c-layout-content style="padding: 24px; background: var(--ccui-surface)">主体</c-layout-content>
    </c-layout>
  </c-layout>
</template>
```

:::

## 监听折叠

`collapse` 事件回调 `(collapsed, type)`，`type` 标识触发来源（`'clickTrigger'`）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const collapsed = ref(false)
const log = ref('（无）')

function onCollapse(val, type) {
  log.value = `collapsed=${val} type=${type}`
}
</script>

<template>
  <c-layout style="min-height: 240px">
    <c-layout-sider v-model:collapsed="collapsed" collapsible @collapse="onCollapse"> Sider </c-layout-sider>
    <c-layout-content style="padding: 24px">最近一次折叠：{{ log }}</c-layout-content>
  </c-layout>
</template>
```

:::

## API

### Layout Props

| 属性名   | 说明                                                          | 类型                              | 默认值  |
| -------- | ------------------------------------------------------------- | --------------------------------- | ------- |
| hasSider | 是否应用包含侧栏的布局；不传时根据后代 `LayoutSider` 自动判断 | `boolean`                         | —       |
| ui       | 为指定区域添加类名，可用区域为 `root`                         | `Partial<Record<区域名, string>>` | —       |
| unstyled | 是否移除默认外观                                              | `boolean`                         | `false` |

Header / Content / Footer 无额外 props，直接渲染对应语义化标签。`style` 可自由覆盖背景 / 内边距等。

### Sider Props

| 属性名                | 说明                                                                                                  | 类型                                            | 默认值   |
| --------------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------- | -------- |
| width                 | 展开宽度                                                                                              | `number \| string`                              | `200`    |
| collapsedWidth        | 折叠后宽度。设为 `0` 时 Sider 完全消失，触发器由 `zeroWidthTriggerStyle` 定位为浮动按钮               | `number \| string`                              | `80`     |
| collapsed             | 当前折叠状态，支持 `v-model:collapsed`                                                                | `boolean`                                       | —        |
| defaultCollapsed      | 初始折叠状态                                                                                          | `boolean`                                       | `false`  |
| collapsible           | 显示底部折叠按钮                                                                                      | `boolean`                                       | `false`  |
| reverseArrow          | 折叠按钮的箭头反向                                                                                    | `boolean`                                       | `false`  |
| trigger               | 兼容属性；当前仅 `null` 有效，用于隐藏触发器。自定义渲染内容请使用 `trigger` 插槽                     | `string \| object \| null`                      | —        |
| theme                 | 主题色                                                                                                | `'light' \| 'dark'`                             | `'dark'` |
| breakpoint            | 响应式断点。视口宽度小于对应断点时自动折叠；解除时自动展开。受控 `collapsed` 时仅 emit 事件不覆盖父值 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | —        |
| zeroWidthTriggerStyle | `collapsedWidth=0` 且当前折叠时，触发器的 inline style（用于做浮动定位）                              | `CSSProperties`                                 | —        |
| ui                    | 为指定区域添加类名，可用区域为 `root`、`children`、`trigger`                                          | `Partial<Record<区域名, string>>`               | —        |
| unstyled              | 是否移除默认外观                                                                                      | `boolean`                                       | `false`  |

### Sider Events

| 事件名           | 说明                                                                         | 回调参数                         |
| ---------------- | ---------------------------------------------------------------------------- | -------------------------------- |
| update:collapsed | 折叠状态变化                                                                 | `(value: boolean)`               |
| collapse         | 折叠被触发，`type` 为 `'clickTrigger'` / `'responsive'`                      | `(value: boolean, type: string)` |
| breakpoint       | 断点状态变化。`broken=true` 表示视口已小于断点（自动折叠），`false` 表示恢复 | `(broken: boolean)`              |

### Sider Slots

| 插槽名  | 说明                 | 作用域参数 |
| ------- | -------------------- | ---------- |
| default | 侧栏内容             | —          |
| trigger | 自定义折叠触发器内容 | —          |
