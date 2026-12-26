# CcBorderBeam 边框流光

一道渐变光沿容器边框循环流动，用于给卡片、容器等内容加一层灵动的视觉强调。

## 何时使用

- 想突出某个卡片 / 面板，让它在页面中更吸睛。
- 营销页、活动入口、AI 能力卡片等需要动态氛围感的场景。

## 基本使用

默认插槽放置被包裹的内容，流光会绕着容器边框流动。`borderRadius` 默认 `8`，与 `c-card` 圆角一致，直接包裹卡片即可严丝合缝；不传 `color` 时使用主题主色渐变。

:::demo

```vue
<script setup lang="ts"></script>

<template>
  <cc-border-beam style="width: 280px">
    <cc-card header="智能助手">边框流光让卡片更有氛围感。</cc-card>
  </cc-border-beam>
</template>
```

:::

## 自定义配色

通过 `color` 传入单个颜色字符串。

:::demo

```vue
<script setup lang="ts"></script>

<template>
  <cc-border-beam color="#ff4d4f" style="width: 280px">
    <cc-card header="限时活动">距开始还有 2 天，先到先得。</cc-card>
  </cc-border-beam>
</template>
```

:::

## 渐变停靠点

`color` 传入停靠点数组（`percent` 取值 0 ~ 100）可得到多色渐变光带。

:::demo

```vue
<script setup lang="ts">
const beamColor = [
  { color: '#1677ff', percent: 0 },
  { color: '#36cfc9', percent: 52 },
  { color: '#95de64', percent: 100 },
]
</script>

<template>
  <cc-border-beam :color="beamColor" style="width: 280px">
    <cc-card header="多色渐变">蓝 → 青 → 绿 的流光。</cc-card>
  </cc-border-beam>
</template>
```

:::

## 内置配色预设

内置 6 套配色预设（Ocean / Sunset / Aurora / Forest / Ember / Nebula），从 `@vaebe/ccui` 导出 `borderBeamPresets`，直接把 `preset.color` 传给 `color` 即可。下方可切换预览。

:::demo

```vue
<script setup lang="ts">
import { borderBeamPresetKeys, borderBeamPresets } from '@vaebe/ccui'
import { computed, ref } from 'vue'

const current = ref('ocean')
const options = borderBeamPresetKeys.map((key) => ({ label: borderBeamPresets[key].name, value: key }))
const preset = computed(() => borderBeamPresets[current.value])
</script>

<template>
  <div style="max-width: 380px">
    <cc-segmented v-model="current" :options="options" block style="margin-bottom: 16px" />
    <cc-border-beam :color="preset.color">
      <cc-card :header="preset.name">
        内置 {{ borderBeamPresetKeys.length }} 套配色，可直接传给 <code>color</code>。
      </cc-card>
    </cc-border-beam>
  </div>
</template>
```

:::

## 调速

`duration` 控制跑完一圈的时长（秒），值越小越快。

:::demo

```vue
<script setup lang="ts"></script>

<template>
  <div style="display: flex; gap: 24px">
    <cc-border-beam :duration="3" style="width: 200px">
      <cc-card header="快速">3s 一圈</cc-card>
    </cc-border-beam>
    <cc-border-beam :duration="10" style="width: 200px">
      <cc-card header="慢速">10s 一圈</cc-card>
    </cc-border-beam>
  </div>
</template>
```

:::

## 多条流光

`count` 控制同时显示的流光数量。多条流光会沿路径均匀错开，不会在起点重叠。

:::demo

```vue
<script setup lang="ts"></script>

<template>
  <cc-border-beam :count="3" :duration="9" style="width: 280px">
    <cc-card header="三条流光">三条光束每隔 3 秒经过同一位置。</cc-card>
  </cc-border-beam>
</template>
```

:::

## 外扩与圆角

`outset` 让流光层相对容器边缘向外扩展，`borderWidth` 调整光带粗细，`borderRadius` 决定边框环圆角；较小的 `size` 可以缩短光带，避免在紧凑卡片的拐角处形成过长尾迹。

:::demo

```vue
<script setup lang="ts"></script>

<template>
  <cc-border-beam :outset="6" :border-width="2" :border-radius="16" :size="40" style="width: 240px">
    <cc-card>外扩 6px、2px 粗光带</cc-card>
  </cc-border-beam>
</template>
```

:::

## 继承真实边框

开启 `asChild` 后不会生成包装层，流光层会直接挂载到唯一的默认插槽元素中。未显式传入 `outset` 时，组件会读取目标元素四边的实际边框宽度；未显式传入 `borderRadius` 时，流光会继承目标元素的圆角，因此支持非对称圆角和 CSS 变量。

如果目标元素使用 `overflow: hidden`、`clip`、`auto` 或 `scroll`，外扩的子元素会被目标自身裁剪。组件会自动把流光收进内容边缘（`outset` 按 `0` 处理），保证流光可见；需要严格覆盖外侧边框时，请使用默认包装模式。

目标元素需要建立定位上下文（例如 `position: relative`），并且默认插槽只能包含一个最终渲染为 `HTMLElement` 的元素或单根组件。

:::demo

```vue
<script setup lang="ts"></script>

<template>
  <cc-border-beam as-child :count="2" border-width="0.125rem" size="3rem">
    <div
      style="
        position: relative;
        width: 280px;
        padding: 20px;
        border: 2px solid #d9d9d9;
        border-radius: 20px 20px 0 0;
      "
    >
      自动读取 2px 边框，并继承非对称圆角。
    </div>
  </cc-border-beam>
</template>
```

:::

## Hover 控制

流光层使用 `.ccui-border-beam__effect` 类，可以通过普通 CSS 控制 hover 时的显示或暂停，不需要额外属性。

```css
.beam-on-hover .ccui-border-beam__effect {
  opacity: 0;
  transition: opacity 0.2s;
}

.beam-on-hover:hover .ccui-border-beam__effect {
  opacity: 1;
}
```

## size 使用限制

建议保持 `size < 2 × min(容器宽度, 容器高度)`。超过该范围时，光带可能同时覆盖两条相对边，视觉上不再像单条连续流光。

## API

### Props

| 参数         | 说明                                                                               | 类型                                | 默认值  |
| ------------ | ---------------------------------------------------------------------------------- | ----------------------------------- | ------- |
| color        | 流光颜色，单色字符串或渐变停靠点数组；不传时用主题主色渐变                         | [BorderBeamColor](#borderbeamcolor) | -       |
| outset       | 流光层相对容器边缘的外扩距离；`asChild` 下未显式传入则读取目标元素四边边框         | `number \| string`                  | `0`     |
| borderWidth  | 边框 / 光带粗细（number 视为 px）                                                  | `number \| string`                  | `1`     |
| borderRadius | 流光层圆角；`asChild` 下未显式传入则继承目标元素，可使用非对称 CSS 圆角            | `number \| string`                  | `8`     |
| size         | 流光渐变层边长，同时控制拐角处的平滑转弯半径（number 视为 px）                     | `number \| string`                  | `100`   |
| duration     | 跑完一圈的时长（秒），必须大于 0                                                   | `number`                            | `6`     |
| count        | 同时显示的流光数量，取大于等于 1 的整数                                            | `number`                            | `1`     |
| asChild      | 移除包装层，并把流光层挂载到唯一的默认插槽 HTMLElement；目标元素需要建立定位上下文 | `boolean`                           | `false` |

### Slots

| 插槽名  | 说明             |
| ------- | ---------------- |
| default | 被流光包裹的内容 |

## CcBorderBeam 类型定义

### BorderBeamColor

```ts
export interface BorderBeamColorStop {
  /** 颜色值，支持任意 CSS 颜色 */
  color: string
  /** 渐变停靠位置，取值 0 ~ 100 */
  percent: number
}

export type BorderBeamColor = string | BorderBeamColorStop[]
```

## 内置预设

从 `@vaebe/ccui` 导出，按定义顺序提供 6 套配色：

```ts
import { borderBeamPresetKeys, borderBeamPresets } from '@vaebe/ccui'

// borderBeamPresetKeys: ['ocean', 'sunset', 'aurora', 'forest', 'ember', 'nebula']
// borderBeamPresets.ocean.color → BorderBeamColorStop[]

export interface BorderBeamPreset {
  key: string
  name: string
  color: BorderBeamColorStop[]
}
```

## 外观定制

通过 `ui` 为 `root`、`effect` 添加类名。使用 `unstyled` 关闭默认装饰并保留结构。
