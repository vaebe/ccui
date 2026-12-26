# Layout 布局

帮助构建中后台页面的整体框架，提供 `<cc-layout>`、`<cc-header>`、`<cc-sider>`、`<cc-content>`、`<cc-footer>` 五个组件。

## 何时使用

- 中后台典型布局：顶部导航 / 侧边导航 / 主体内容 / 底部信息。
- 在 `<cc-layout>` 嵌套 `<cc-layout>` 实现复杂分栏。

## 基本使用

最简的"上中下"结构。

:::demo

```vue
<template>
  <cc-layout style="min-height: 240px">
    <cc-header style="background: var(--ccui-color-primary); color: var(--ccui-color-text-light-solid)"
      >Header</cc-header
    >
    <cc-content style="padding: 24px; background: var(--ccui-area)">Content</cc-content>
    <cc-footer style="text-align: center">Footer</cc-footer>
  </cc-layout>
</template>
```

:::

## 含侧边栏

`<cc-sider>` 直接放在 `<cc-layout>` 第一位作为左栏。

:::demo

```vue
<template>
  <cc-layout style="min-height: 240px">
    <cc-sider style="background: #001529; color: rgba(255, 255, 255, 0.65); padding: 12px"> Sider </cc-sider>
    <cc-layout>
      <cc-header style="background: var(--ccui-color-primary); color: var(--ccui-color-text-light-solid)"
        >Header</cc-header
      >
      <cc-content style="padding: 24px">Main</cc-content>
      <cc-footer style="text-align: center">Footer</cc-footer>
    </cc-layout>
  </cc-layout>
</template>
```

:::

## 可折叠侧边栏

`collapsible` 在底部加上一个折叠按钮；用 `v-model:collapsed` 双向同步状态。

:::demo

```vue
<script setup>
import { ref } from 'vue'

const collapsed = ref(false)
</script>

<template>
  <cc-layout style="min-height: 280px">
    <cc-sider
      v-model:collapsed="collapsed"
      collapsible
      style="background: #001529; color: rgba(255, 255, 255, 0.65); padding: 12px"
    >
      Sider menu
    </cc-sider>
    <cc-layout>
      <cc-header style="background: var(--ccui-color-primary)" />
      <cc-content style="padding: 24px"> 当前 collapsed = {{ collapsed }} </cc-content>
    </cc-layout>
  </cc-layout>
</template>
```

:::

## 自定义宽度

`width` 设置展开宽度，`collapsedWidth` 设置折叠后的宽度。

:::demo

```vue
<template>
  <cc-layout style="min-height: 240px">
    <cc-sider
      :width="240"
      :collapsed-width="60"
      collapsible
      :default-collapsed="true"
      style="background: #001529; color: rgba(255, 255, 255, 0.65); padding: 12px"
    >
      <p>展开 240，折叠 60</p>
    </cc-sider>
    <cc-content style="padding: 24px">主体</cc-content>
  </cc-layout>
</template>
```

:::

## 浅色侧边栏

`theme="light"` 用浅色背景的 sider，更适合品牌色顶栏 + 白色侧栏的搭配。

:::demo

```vue
<template>
  <cc-layout style="min-height: 240px">
    <cc-sider theme="light" style="border-inline-end: 1px solid var(--ccui-color-border-secondary); padding: 12px">
      浅色 Sider
    </cc-sider>
    <cc-layout>
      <cc-header
        style="background: var(--ccui-color-bg-container); border-bottom: 1px solid var(--ccui-color-border-secondary); color: var(--ccui-color-text)"
      >
        Header
      </cc-header>
      <cc-content style="padding: 24px; background: var(--ccui-area)">主体</cc-content>
    </cc-layout>
  </cc-layout>
</template>
```

:::

## 监听折叠

`collapse` 事件回调 `(collapsed, type)`，`type` 标识触发来源（`'clickTrigger'`）。

:::demo

```vue
<script setup>
import { ref } from 'vue'

const collapsed = ref(false)
const log = ref('（无）')

function onCollapse(val, type) {
  log.value = `collapsed=${val} type=${type}`
}
</script>

<template>
  <cc-layout style="min-height: 240px">
    <cc-sider v-model:collapsed="collapsed" collapsible @collapse="onCollapse"> Sider </cc-sider>
    <cc-content style="padding: 24px">最近一次折叠：{{ log }}</cc-content>
  </cc-layout>
</template>
```

:::

## API

### CcLayout Props

| 参数     | 类型      | 默认值 | 说明                                                          |
| -------- | --------- | ------ | ------------------------------------------------------------- |
| hasSider | `boolean` | —      | 是否应用包含侧栏的布局；不传时根据后代 `LayoutSider` 自动判断 |

Header / Content / Footer 无额外 props，直接渲染对应语义化标签。`style` 可自由覆盖背景 / 内边距等。

### CcSider Props

| 参数                  | 类型                                            | 默认值   | 说明                                                                                                  |
| --------------------- | ----------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------- |
| width                 | `number \| string`                              | `200`    | 展开宽度                                                                                              |
| collapsedWidth        | `number \| string`                              | `80`     | 折叠后宽度。设为 `0` 时 Sider 完全消失，触发器由 `zeroWidthTriggerStyle` 定位为浮动按钮               |
| collapsed             | `boolean`                                       | —        | 当前折叠状态，支持 `v-model:collapsed`                                                                |
| defaultCollapsed      | `boolean`                                       | `false`  | 初始折叠状态                                                                                          |
| collapsible           | `boolean`                                       | `false`  | 显示底部折叠按钮                                                                                      |
| reverseArrow          | `boolean`                                       | `false`  | 折叠按钮的箭头反向                                                                                    |
| trigger               | `string \| object \| null`                      | —        | 兼容属性；当前仅 `null` 有效，用于隐藏触发器。自定义渲染内容请使用 `trigger` 插槽                     |
| theme                 | `'light' \| 'dark'`                             | `'dark'` | 主题色                                                                                                |
| breakpoint            | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | —        | 响应式断点。视口宽度小于对应断点时自动折叠；解除时自动展开。受控 `collapsed` 时仅 emit 事件不覆盖父值 |
| zeroWidthTriggerStyle | `CSSProperties`                                 | —        | `collapsedWidth=0` 且当前折叠时，触发器的 inline style（用于做浮动定位）                              |

### CcSider Events

| 事件             | 回调签名                         | 说明                                                                         |
| ---------------- | -------------------------------- | ---------------------------------------------------------------------------- |
| update:collapsed | `(value: boolean)`               | 折叠状态变化                                                                 |
| collapse         | `(value: boolean, type: string)` | 折叠被触发，`type` 为 `'clickTrigger'` / `'responsive'`                      |
| breakpoint       | `(broken: boolean)`              | 断点状态变化。`broken=true` 表示视口已小于断点（自动折叠），`false` 表示恢复 |

### CcSider Slots

| 插槽名  | 说明                 |
| ------- | -------------------- |
| default | 侧栏内容             |
| trigger | 自定义折叠触发器内容 |

## 样式定制

`CcLayout`、`CcContent`、`CcFooter`、`CcHeader`、`CcSider` 支持通过 `class` 或 `ui.root` 设置根节点类名。`unstyled` 保留布局和交互，关闭本组件的默认装饰。 `CcSider` 还支持 `ui.children` 和 `ui.trigger`。
