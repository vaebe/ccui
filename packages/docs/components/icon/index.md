# Icon 图标

通过名称使用内置 SVG 图标。图标默认继承文字颜色和字号，支持 `FileText` 和 `file-text` 两种写法。

## 基本使用

通过 `name` 指定图标，使用 `size` 和 `color` 设置大小与颜色。

:::demo

```vue
<template>
  <div style="display: flex; gap: 20px; align-items: center; flex-wrap: wrap">
    <c-icon name="Search" :size="20" title="搜索" />
    <c-icon name="Paperclip" :size="20" title="添加附件" />
    <c-icon name="Sparkles" :size="20" title="生成摘要" />
    <c-icon name="BookmarkFilled" color="var(--ccui-primary)" :size="20" title="已收藏" />
    <c-icon name="Loading" :size="20" spin title="加载中" />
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
  <c-button
    type="text"
    circle
    :aria-label="saved ? '移除书签' : '添加书签'"
    :aria-pressed="saved"
    @click="saved = !saved"
  >
    <c-icon :name="saved ? 'BookmarkFilled' : 'Bookmark'" :size="22" />
  </c-button>
</template>
```

:::

## API

### Props

| 属性名        | 说明                                                            | 类型                              | 默认值  |
| ------------- | --------------------------------------------------------------- | --------------------------------- | ------- |
| name          | 内置图标名，未匹配时留空                                        | `string`                          | `''`    |
| size          | 支持 `xs` 至 `xl`、像素数值和 CSS 长度，默认继承字号            | `number \| string`                | —       |
| color         | 图标颜色，默认继承文字颜色                                      | `string`                          | `''`    |
| rotate        | 顺时针旋转角度                                                  | `number`                          | `0`     |
| spin          | 是否持续旋转                                                    | `boolean`                         | `false` |
| spinDirection | 顺时针或逆时针旋转                                              | `'cw' \| 'ccw'`                   | `'cw'`  |
| loading       | 是否显示加载图标                                                | `boolean`                         | `false` |
| clickable     | 是否启用按钮语义和键盘操作                                      | `boolean`                         | `false` |
| disabled      | 是否禁用交互                                                    | `boolean`                         | `false` |
| title         | 提示文字                                                        | `string`                          | `''`    |
| ariaLabel     | 无障碍名称                                                      | `string`                          | `''`    |
| ui            | 为指定区域添加类名，可用区域为 `root`、`content`、`loadingIcon` | `Partial<Record<区域名, string>>` | —       |
| unstyled      | 是否移除默认外观                                                | `boolean`                         | `false` |

### Events

| 事件名 | 说明                                                    | 回调参数              |
| ------ | ------------------------------------------------------- | --------------------- |
| click  | 点击图标时触发。设置 `clickable` 后也可用回车或空格触发 | `(event: MouseEvent)` |
