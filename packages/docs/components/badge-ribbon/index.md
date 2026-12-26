# BadgeRibbon 缎带徽标

在卡片角落添加缎带，突出新品、折扣等标记。

## 基本使用

`text` 设置缎带文字，默认 slot 是被装饰的内容。

:::demo

```vue
<template>
  <c-badge-ribbon text="Hippies">
    <c-card title="缎带示例" style="width: 280px"> 内容主体... </c-card>
  </c-badge-ribbon>
</template>
```

:::

## 不同位置

`placement: 'start' | 'end'`，默认 `end`（右上）。

:::demo

```vue
<template>
  <c-flex vertical :gap="12">
    <c-badge-ribbon text="右上" placement="end">
      <div style="width: 200px; height: 80px; background: var(--ccui-surface); border-radius: 4px"></div>
    </c-badge-ribbon>
    <c-badge-ribbon text="左上" placement="start" style="margin-top: 12px">
      <div style="width: 200px; height: 80px; background: var(--ccui-surface); border-radius: 4px"></div>
    </c-badge-ribbon>
  </c-flex>
</template>
```

:::

## 预设色

13 种预设色名：`pink` / `magenta` / `red` / `volcano` / `orange` / `yellow` / `gold` / `cyan` / `lime` / `green` / `blue` / `geekblue` / `purple`。

:::demo

```vue
<script setup lang="ts">
const colors = [
  'pink',
  'red',
  'volcano',
  'orange',
  'gold',
  'lime',
  'green',
  'cyan',
  'blue',
  'geekblue',
  'purple',
  'magenta',
]
</script>

<template>
  <div style="display: flex; flex-wrap: wrap; gap: 16px">
    <c-badge-ribbon v-for="c in colors" :key="c" :text="c" :color="c">
      <div style="width: 120px; height: 56px; background: var(--ccui-surface); border-radius: 4px"></div>
    </c-badge-ribbon>
  </div>
</template>
```

:::

## 自定义色

非预设字符串作为 CSS color 字面量（`#hex` / `rgb()` / 命名色）。

:::demo

```vue
<template>
  <c-flex vertical :gap="12">
    <c-badge-ribbon text="自定义" color="#ff5500">
      <div style="width: 200px; height: 80px; background: var(--ccui-surface); border-radius: 4px"></div>
    </c-badge-ribbon>
    <c-badge-ribbon text="渐变色" color="hotpink" style="margin-top: 12px">
      <div style="width: 200px; height: 80px; background: var(--ccui-surface); border-radius: 4px"></div>
    </c-badge-ribbon>
  </c-flex>
</template>
```

:::

## 自定义文字

需要图标 + 文字时用 `text` slot 完全自定义。

:::demo

```vue
<template>
  <c-badge-ribbon color="red">
    <template #text>
      <span><c-icon name="Clock" :size="14" /> 限时</span>
    </template>
    <div style="width: 200px; height: 80px; background: var(--ccui-surface); border-radius: 4px"></div>
  </c-badge-ribbon>
</template>
```

:::

## API

### Props

| 属性名    | 说明                                                               | 类型                              | 默认值  |
| --------- | ------------------------------------------------------------------ | --------------------------------- | ------- |
| text      | 缎带文字（slot `text` 优先）                                       | `string`                          | `''`    |
| color     | 预设色名 / CSS color 字符串；预设色走 modifier，其余走 inline 背景 | `string`                          | `''`    |
| placement | 缎带位置（右上 / 左上）                                            | `'start' \| 'end'`                | `end`   |
| ui        | 为指定区域添加类名，可用区域为 `root`、`ribbon`、`text`、`corner`  | `Partial<Record<区域名, string>>` | —       |
| unstyled  | 是否移除默认外观                                                   | `boolean`                         | `false` |

### Slots

| 插槽名  | 说明                                      | 作用域参数 |
| ------- | ----------------------------------------- | ---------- |
| default | 被装饰的内容（缎带浮于其右/左上角）       | —          |
| text    | 缎带内文字 / 节点，优先级高于 `text` prop | —          |
