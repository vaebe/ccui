# CcIcon 图标

通过名称使用内置 SVG 图标。图标默认继承文字颜色和字号，支持 `FileText` 和 `file-text` 两种写法。

:::demo

```vue
<template>
  <div style="display: flex; gap: 20px; align-items: center; flex-wrap: wrap">
    <cc-icon name="Search" :size="20" title="搜索" />
    <cc-icon name="Paperclip" :size="20" title="添加附件" />
    <cc-icon name="Sparkles" :size="20" title="生成摘要" />
    <cc-icon name="BookmarkFilled" color="var(--ccui-primary)" :size="20" title="已收藏" />
    <cc-icon name="Loading" :size="20" spin title="加载中" />
  </div>
</template>
```

:::

## 图标库

点击图标复制可直接使用的 Vue 示例。想单独引入某个 SVG 组件，请前往[按需图标库](/icons/)。

<script setup>
import Gallery from '../../.vitepress/theme/tools/Gallery.vue'
</script>

<Gallery named />

## 选中状态

收藏、点赞和书签可切换为实心图标。为可点击的图标提供操作名称，让键盘和读屏用户也能使用。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const saved = ref(false)
</script>
<template>
  <cc-icon
    :name="saved ? 'BookmarkFilled' : 'Bookmark'"
    :title="saved ? '移除书签' : '添加书签'"
    :aria-pressed="saved"
    :size="22"
    clickable
    @click="saved = !saved"
  />
</template>
```

:::

## API

| 属性                | 用途                                            |
| ------------------- | ----------------------------------------------- |
| name                | 内置图标名。名称不存在时留空，不加载远端资源    |
| size                | 支持 xs、sm、md、lg、xl，或像素数值和 CSS 长度  |
| color               | 图标颜色，默认跟随文字                          |
| rotate              | 顺时针旋转角度                                  |
| spin、spinDirection | 开启旋转，方向为 cw 或 ccw                      |
| loading             | 显示加载图标，遵循减少动效设置                  |
| clickable、disabled | 开启按钮语义和键盘操作，或禁用交互              |
| title、ariaLabel    | 提示与无障碍名称                                |
| ui、unstyled        | 定制 root、content、loadingIcon，或关闭默认外观 |

启用 `clickable` 后可通过 Enter 或空格触发 `click`。
