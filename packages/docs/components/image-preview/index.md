# ImagePreview 图片预览

点击缩略图查看大图，支持缩放和切换图片。

## 基本使用

最简用法：把图片数组传给 `items`，组件自动渲染缩略图列表，点击打开预览。

:::demo

```vue
<script setup lang="ts">
const items = [
  { src: 'https://picsum.photos/seed/a/600/400', alt: '风景 A' },
  { src: 'https://picsum.photos/seed/b/600/400', alt: '风景 B' },
  { src: 'https://picsum.photos/seed/c/600/400', alt: '风景 C' },
]
</script>

<template>
  <c-image-preview :items="items" />
</template>
```

:::

`items` 也接 `string[]` 简写：

:::demo

```vue
<script setup lang="ts">
const items = ['https://picsum.photos/seed/x/600/400', 'https://picsum.photos/seed/y/600/400']
</script>

<template>
  <c-image-preview :items="items" />
</template>
```

:::

## 受控预览

传 `preview` 对象进入受控模式。外部按钮控制打开 / 关闭 / 当前下标。

:::demo

```vue
<script setup lang="ts">
import { reactive } from 'vue'
const preview = reactive({ visible: false, current: 0 })
const items = [
  { src: 'https://picsum.photos/seed/m/600/400', alt: 'M' },
  { src: 'https://picsum.photos/seed/n/600/400', alt: 'N' },
  { src: 'https://picsum.photos/seed/o/600/400', alt: 'O' },
]
const onUpdate = (next) => {
  Object.assign(preview, next)
}
const open = (i) => {
  preview.current = i
  preview.visible = true
}
</script>

<template>
  <c-flex wrap align="center" :gap="8">
    <c-button @click="open(0)">看第 1 张</c-button>
    <c-button @click="open(1)">看第 2 张</c-button>
    <c-button @click="open(2)">看第 3 张</c-button>
  </c-flex>
  <c-image-preview :items="items" :preview="preview" @update:preview="onUpdate" />
</template>
```

:::

## 图片缩放

打开预览后：

- 使用工具栏按钮放大、缩小或重置图片，默认缩放范围为 0.25 至 6 倍。
- `ArrowLeft` / `ArrowRight` 切换上 / 下一张（循环）。
- `Escape` 关闭预览。

:::demo

```vue
<script setup lang="ts">
const items = [
  'https://picsum.photos/seed/p/600/400',
  'https://picsum.photos/seed/q/600/400',
  'https://picsum.photos/seed/r/600/400',
]
</script>

<template>
  <c-image-preview :items="items" :max-zoom="8" :min-zoom="0.5" />
</template>
```

:::

## 自定义缩略图

传入默认插槽时，缩略图完全由父组件渲染，预览图片仍由 `items` 提供；预览状态走受控，由父组件决定当前显示哪张。

:::demo

```vue
<script setup lang="ts">
import { reactive } from 'vue'
const preview = reactive({ visible: false, current: 0 })
const items = [
  { src: 'https://picsum.photos/seed/u/600/400', alt: 'U' },
  { src: 'https://picsum.photos/seed/v/600/400', alt: 'V' },
]
const onUpdate = (next) => Object.assign(preview, next)
const open = (i) => {
  preview.current = i
  preview.visible = true
}
</script>

<template>
  <c-image-preview :items="items" :preview="preview" @update:preview="onUpdate">
    <div style="display: flex; gap: 12px">
      <img
        v-for="(it, i) in items"
        :key="i"
        :src="it.src"
        style="width: 100px; height: 100px; object-fit: cover; cursor: zoom-in"
        @click="open(i)"
      />
    </div>
  </c-image-preview>
</template>
```

:::

## 行为说明

- **循环切换**：`prev` 在首张回到末尾；`next` 在末尾回到首张。
- **键盘监听**：仅在 `visible=true` 时绑定 `window.keydown`，关闭后解绑；组件卸载强制解绑防泄漏。
- **缩放重置**：每次切换图片自动 `scale=1`。
- **z-index 1100**：高于 Modal / Drawer，避免被覆盖。

## API

### Props

| 属性名   | 说明                                                                                  | 类型                                          | 默认值  |
| -------- | ------------------------------------------------------------------------------------- | --------------------------------------------- | ------- |
| items    | 图片数组；传则自动渲染缩略图，不传走默认 slot 模式                                    | `string[] \| { src: string; alt?: string }[]` | —       |
| preview  | 受控预览状态；传则受控，未传则内部维护                                                | `{ visible?: boolean; current?: number }`     | —       |
| maxZoom  | 缩放上限                                                                              | `number`                                      | `6`     |
| minZoom  | 缩放下限                                                                              | `number`                                      | `0.25`  |
| ui       | 为指定区域添加类名，可用区域为 `root`、`thumb`、`mask`、`toolbar`、`image`、`counter` | `Partial<Record<区域名, string>>`             | —       |
| unstyled | 是否移除默认外观                                                                      | `boolean`                                     | `false` |

### Events

| 事件名         | 说明                 | 回调参数                                |
| -------------- | -------------------- | --------------------------------------- |
| update:preview | 受控模式回写         | `{ visible: boolean; current: number }` |
| change         | 当前显示图片下标变化 | `current: number`                       |
| visible-change | 打开 / 关闭预览      | `visible: boolean`                      |

### Slots

| 插槽名  | 说明                           | 作用域参数 |
| ------- | ------------------------------ | ---------- |
| default | 缩略图等内容由父组件自定义渲染 | —          |
