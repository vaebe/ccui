# Carousel 走马灯

在同一区域轮流展示图片或卡片，支持自动播放和手动切换。

## 基本使用

每个直接子节点会被当作一帧，`Carousel` 自动渲染指示器。

:::demo

```vue
<template>
  <c-carousel style="height: 160px">
    <div
      style="height: 160px; background: var(--ccui-primary); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      第 1 帧
    </div>
    <div
      style="height: 160px; background: var(--ccui-info); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      第 2 帧
    </div>
    <div
      style="height: 160px; background: var(--ccui-success); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      第 3 帧
    </div>
  </c-carousel>
</template>
```

:::

## 自动播放

`autoplay` 开启自动播放，`autoplay-speed` 控制间隔。

:::demo

```vue
<template>
  <c-carousel autoplay :autoplay-speed="2000" style="height: 160px">
    <div
      style="height: 160px; background: var(--ccui-primary); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      A
    </div>
    <div
      style="height: 160px; background: var(--ccui-info); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      B
    </div>
    <div
      style="height: 160px; background: var(--ccui-success); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      C
    </div>
  </c-carousel>
</template>
```

:::

## 悬停暂停

配合 `autoplay` 启用 `pause-on-hover`，鼠标移入时挂起轮播计时器，移出后立即恢复。常用于「Banner / 推荐位」让用户可以从容查看当前帧内容。

:::demo

```vue
<template>
  <c-carousel autoplay pause-on-hover :autoplay-speed="1500" style="height: 160px">
    <div
      style="height: 160px; background: var(--ccui-primary); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      鼠标移入即暂停 1
    </div>
    <div
      style="height: 160px; background: var(--ccui-info); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      鼠标移入即暂停 2
    </div>
    <div
      style="height: 160px; background: var(--ccui-success); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      鼠标移入即暂停 3
    </div>
  </c-carousel>
</template>
```

:::

## 同时展示多张卡片

`slides-to-show` 让一次显示多张帧，常用于商品卡片墙 / 头像列表横向轮播。当 `total <= slidesToShow` 时只渲染 1 个指示器。

所有卡片共用容器高度。需要根据屏幕宽度调整展示数量时，请动态传入 `slidesToShow`。

:::demo

```vue
<template>
  <c-carousel :slides-to-show="3" arrows style="height: 140px">
    <div
      v-for="i in 6"
      :key="i"
      :style="{
        height: '140px',
        margin: '0 6px',
        borderRadius: '8px',
        background: 'var(--ccui-selected)',
        color: 'var(--ccui-primary)',
        textAlign: 'center',
        lineHeight: '140px',
        fontSize: '20px',
      }"
    >
      商品 {{ i }}
    </div>
  </c-carousel>
</template>
```

:::

## 设置滚动数量

搭配 `slides-to-show` 一起使用，`slides-to-scroll` 控制 next/prev/autoplay 每次推进的步幅。下例每屏 3 张、每次切 2 张，常用于「成组翻页」式横向列表。

:::demo

```vue
<template>
  <c-carousel :slides-to-show="3" :slides-to-scroll="2" autoplay :autoplay-speed="2000" style="height: 140px">
    <div
      v-for="i in 8"
      :key="i"
      :style="{
        height: '140px',
        margin: '0 6px',
        borderRadius: '8px',
        background: i % 2 ? 'var(--ccui-surface)' : 'var(--ccui-selected)',
        color: 'var(--ccui-text)',
        textAlign: 'center',
        lineHeight: '140px',
        fontSize: '20px',
      }"
    >
      卡片 {{ i }}
    </div>
  </c-carousel>
</template>
```

:::

## 指示器位置

`dot-position` 支持 `top` / `bottom`（默认）/ `left` / `right`。

:::demo

```vue
<template>
  <c-flex vertical :gap="16">
    <c-carousel dot-position="top" style="height: 140px">
      <div
        style="height: 140px; background: var(--ccui-primary); color: var(--ccui-on-primary); line-height: 140px; text-align: center"
      >
        top
      </div>
      <div
        style="height: 140px; background: var(--ccui-info); color: var(--ccui-on-primary); line-height: 140px; text-align: center"
      >
        top
      </div>
    </c-carousel>
    <c-carousel dot-position="left" style="height: 140px">
      <div
        style="height: 140px; background: var(--ccui-primary); color: var(--ccui-on-primary); line-height: 140px; text-align: center"
      >
        left
      </div>
      <div
        style="height: 140px; background: var(--ccui-info); color: var(--ccui-on-primary); line-height: 140px; text-align: center"
      >
        left
      </div>
    </c-carousel>
  </c-flex>
</template>
```

:::

## 渐隐切换

`effect="fade"` 用透明度做切换，适合海报类内容。

:::demo

```vue
<template>
  <c-carousel effect="fade" autoplay :autoplay-speed="2500" style="height: 160px">
    <div style="height: 160px; background: linear-gradient(135deg, var(--ccui-primary), var(--ccui-selected))" />
    <div style="height: 160px; background: linear-gradient(135deg, var(--ccui-info), var(--ccui-surface))" />
    <div style="height: 160px; background: linear-gradient(135deg, var(--ccui-success), var(--ccui-pressed))" />
  </c-carousel>
</template>
```

:::

## 前后切换箭头

`arrows` 显示左右切换箭头。配合 `infinite="false"` 在边界停住。

:::demo

```vue
<template>
  <c-carousel arrows :infinite="false" style="height: 160px">
    <div
      style="height: 160px; background: var(--ccui-primary); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      1
    </div>
    <div
      style="height: 160px; background: var(--ccui-info); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      2
    </div>
    <div
      style="height: 160px; background: var(--ccui-success); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      3
    </div>
  </c-carousel>
</template>
```

:::

## 触摸滑动

默认启用 swipe 手势（`swipeable`），左右滑动切换帧。`swipe-threshold` 控制触发阈值（默认 40px）。

:::demo

```vue
<template>
  <c-carousel style="height: 160px">
    <div
      style="height: 160px; background: var(--ccui-primary); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      向左滑动查看下一帧，向右滑动返回上一帧
    </div>
    <div
      style="height: 160px; background: var(--ccui-info); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      B
    </div>
    <div
      style="height: 160px; background: var(--ccui-success); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      C
    </div>
  </c-carousel>
</template>
```

:::

## 自定义指示器

通过 `customDot` 作用域插槽自定义每个指示器的渲染内容，接收 `{ index, isActive }`。

:::demo

```vue
<template>
  <c-carousel style="height: 160px">
    <div
      style="height: 160px; background: var(--ccui-primary); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      1
    </div>
    <div
      style="height: 160px; background: var(--ccui-info); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      2
    </div>
    <div
      style="height: 160px; background: var(--ccui-success); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      3
    </div>
    <template #customDot="{ index, isActive }">
      <span
        :style="{
          display: 'inline-block',
          width: '20px',
          height: '20px',
          borderRadius: '50%',
          background: isActive ? 'var(--ccui-primary)' : 'var(--ccui-border)',
          cursor: 'pointer',
          transition: 'background 0.3s',
        }"
      >
        {{ index + 1 }}
      </span>
    </template>
  </c-carousel>
</template>
```

:::

## 受控模式

通过 `v-model` 接管激活索引，外部按钮也能驱动跳转。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const active = ref(0)
</script>

<template>
  <c-carousel v-model="active" style="height: 160px">
    <div
      style="height: 160px; background: var(--ccui-primary); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      0
    </div>
    <div
      style="height: 160px; background: var(--ccui-info); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      1
    </div>
    <div
      style="height: 160px; background: var(--ccui-success); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      2
    </div>
  </c-carousel>
  <div style="margin-top: 12px; display: flex; gap: 8px">
    <c-button @click="active = (active + 2) % 3">上一帧</c-button>
    <c-button @click="active = (active + 1) % 3">下一帧</c-button>
    <c-button @click="active = 0">回到首帧</c-button>
  </div>
</template>
```

:::

## 命令式调用

通过模板 ref 拿到 `next` / `prev` / `goTo` 三个方法，做更复杂的外部联动。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const carouselRef = ref<{
  next: () => void
  prev: () => void
  goTo: (i: number, dontAnimate?: boolean) => void
} | null>(null)
</script>

<template>
  <c-carousel ref="carouselRef" style="height: 160px">
    <div
      style="height: 160px; background: var(--ccui-primary); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      A
    </div>
    <div
      style="height: 160px; background: var(--ccui-info); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      B
    </div>
    <div
      style="height: 160px; background: var(--ccui-success); color: var(--ccui-on-primary); line-height: 160px; text-align: center"
    >
      C
    </div>
  </c-carousel>
  <div style="margin-top: 12px; display: flex; gap: 8px">
    <c-button @click="carouselRef?.prev()">prev()</c-button>
    <c-button @click="carouselRef?.next()">next()</c-button>
    <c-button @click="carouselRef?.goTo(2, true)">goTo(2, true)</c-button>
  </div>
</template>
```

:::

## API

### Props

| 属性名         | 说明                                                                     | 类型                                     | 默认值      |
| -------------- | ------------------------------------------------------------------------ | ---------------------------------------- | ----------- |
| modelValue     | 当前激活索引，支持 `v-model`；不传则非受控                               | `number`                                 | —           |
| defaultActive  | 非受控初始索引                                                           | `number`                                 | `0`         |
| autoplay       | 是否自动播放                                                             | `boolean`                                | `false`     |
| autoplaySpeed  | 自动播放间隔（毫秒）                                                     | `number`                                 | `3000`      |
| dots           | 是否显示指示器                                                           | `boolean`                                | `true`      |
| dotPosition    | 指示器位置                                                               | `'top' \| 'bottom' \| 'left' \| 'right'` | `'bottom'`  |
| effect         | 切换动效。`scrollx` 横向位移；`fade` 透明度交替                          | `'scrollx' \| 'fade'`                    | `'scrollx'` |
| infinite       | 是否循环；末尾点 next 回到 0、首位点 prev 跳到末尾                       | `boolean`                                | `true`      |
| arrows         | 是否显示前后切换箭头                                                     | `boolean`                                | `false`     |
| pauseOnHover   | autoplay 模式下鼠标 hover 是否暂停                                       | `boolean`                                | `false`     |
| slidesToShow   | 一次展示几张幻灯片，仅 `effect='scrollx'` 生效                           | `number`                                 | `1`         |
| slidesToScroll | 一次切换几张幻灯片，仅 `effect='scrollx'` 生效                           | `number`                                 | `1`         |
| duration       | 切换动画时长（毫秒），同时控制 transition-duration                       | `number`                                 | `500`       |
| swipeable      | 是否启用触摸/指针 swipe 手势                                             | `boolean`                                | `true`      |
| swipeThreshold | swipe 触发阈值（像素），滑动距离超过此值才切换                           | `number`                                 | `40`        |
| ui             | 为指定区域添加类名，可用区域为 `root`、`slide`、`arrow`、`dots`、`track` | `Partial<Record<区域名, string>>`        | —           |
| unstyled       | 是否移除默认外观                                                         | `boolean`                                | `false`     |

### Events

| 事件名            | 说明                        | 回调参数                          |
| ----------------- | --------------------------- | --------------------------------- |
| update:modelValue | 切换时（受控/非受控均触发） | `(value: number)`                 |
| change            | 实际切换帧时（动画开始）    | `(current: number, prev: number)` |
| afterChange       | 切换动画结束后              | `(current: number)`               |

### Slots

| 插槽名    | 说明                                   | 作用域参数                             |
| --------- | -------------------------------------- | -------------------------------------- |
| default   | 每个直接子节点作为一帧                 | —                                      |
| customDot | 自定义每个指示器内容，点击外层 li 跳转 | `{ index: number, isActive: boolean }` |

### Methods

| 方法名          | 说明                                      | 类型                                             |
| --------------- | ----------------------------------------- | ------------------------------------------------ |
| next            | 切到下一帧（受 `infinite` 影响）          | `() => void`                                     |
| prev            | 切到上一帧（受 `infinite` 影响）          | `() => void`                                     |
| goTo            | 跳到指定索引；`dontAnimate=true` 跳过动画 | `(index: number, dontAnimate?: boolean) => void` |
| getCurrentIndex | 获取当前激活索引                          | `() => number`                                   |
