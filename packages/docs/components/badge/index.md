# Badge 徽标数

在头像或图标旁显示未读数量或状态。

## 基本使用

将需要标记的内容放入默认插槽，通过 `count` 设置数量。

:::demo

```vue
<template>
  <c-flex wrap align="center" :gap="24">
    <c-badge :count="5">
      <span class="head-example" />
    </c-badge>

    <c-badge :count="0" show-zero>
      <span class="head-example" />
    </c-badge>

    <c-badge :count="99">
      <span class="head-example" />
    </c-badge>

    <c-badge :count="100">
      <span class="head-example" />
    </c-badge>

    <c-badge :count="200" :overflow-count="99">
      <span class="head-example" />
    </c-badge>
  </c-flex>
</template>

<style>
.head-example {
  width: 42px;
  height: 42px;
  background: var(--ccui-surface);
  border-radius: 4px;
  display: inline-block;
}
</style>
```

:::

## 独立使用

不传入默认插槽时，徽标会在当前位置直接显示。

:::demo

```vue
<template>
  <c-flex wrap align="center" :gap="8">
    <c-badge :count="25" />
    <c-badge :count="4" :style="{ backgroundColor: '#52c41a' }" />
  </c-flex>
</template>
```

:::

## 小红点

无需展示具体数量时，使用 `dot` 标记新消息。

:::demo

```vue
<template>
  <c-badge dot>
    <span class="head-example" />
  </c-badge>
</template>

<style>
.head-example {
  width: 42px;
  height: 42px;
  background: var(--ccui-surface);
  border-radius: 4px;
  display: inline-block;
}
</style>
```

:::

## 状态点

通过 `status` 指定状态，配合 `text` 显示状态说明。

:::demo

```vue
<template>
  <c-flex vertical :gap="12">
    <c-badge status="success" text="Success" />
    <c-badge status="error" text="Error" />
    <c-badge status="default" text="Default" />
    <c-badge status="processing" text="Processing" />
    <c-badge status="warning" text="Warning" />
  </c-flex>
</template>
```

:::

## 自定义颜色

`color` 接受任意 CSS 颜色字符串（预设色名 / 十六进制 / rgb 都行）。

:::demo

```vue
<template>
  <c-flex wrap align="center" :gap="24">
    <c-badge :count="5" color="#fa541c">
      <span class="head-example" />
    </c-badge>
    <c-badge :count="5" color="#52c41a">
      <span class="head-example" />
    </c-badge>
    <c-badge :count="5" color="#722ed1">
      <span class="head-example" />
    </c-badge>
    <c-badge :count="5" color="#13c2c2">
      <span class="head-example" />
    </c-badge>
  </c-flex>
</template>

<style>
.head-example {
  width: 42px;
  height: 42px;
  background: var(--ccui-surface);
  border-radius: 4px;
  display: inline-block;
}
</style>
```

:::

## 徽标偏移

`offset: [x, y]` 调整徽标相对默认位置的偏移量（单位 px）。

:::demo

```vue
<template>
  <c-space wrap>
    <c-badge :count="5" class="head-badge">
      <span class="head-example" />
    </c-badge>
    默认
    <c-badge :count="5" :offset="[-4, 4]" class="head-badge">
      <span class="head-example" />
    </c-badge>
    offset=[-4, 4]
    <c-badge :count="5" :offset="[10, -10]" class="head-badge">
      <span class="head-example" />
    </c-badge>
    offset=[10, -10]
  </c-space>
</template>

<style>
/* 间距加在 badge 外层，避免推开徽标锚点 */
.head-badge {
  margin-right: 8px;
}
.head-example {
  width: 42px;
  height: 42px;
  background: var(--ccui-surface);
  border-radius: 4px;
  display: inline-block;
}
</style>
```

:::

## 文字徽标

`count` 也接受字符串，常用作产品列表的「NEW / HOT / 限时」角标。

:::demo

```vue
<template>
  <c-flex wrap align="center" :gap="24">
    <c-badge count="NEW">
      <span class="head-example-lg" />
    </c-badge>
    <c-badge count="HOT" color="#fa541c">
      <span class="head-example-lg" />
    </c-badge>
    <c-badge count="限时" color="#722ed1">
      <span class="head-example-lg" />
    </c-badge>
  </c-flex>
</template>

<style>
.head-example-lg {
  width: 60px;
  height: 60px;
  background: var(--ccui-surface);
  border-radius: 4px;
  display: inline-block;
}
</style>
```

:::

## 通知与未读消息

通知图标显示未读数量，收件箱用圆点提示新消息。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const count = ref(8)
</script>

<template>
  <c-flex wrap align="center" :gap="16">
    <c-badge :count="count">
      <c-icon name="Bell" :size="24" title="通知" />
    </c-badge>
    <c-badge dot>
      <c-icon name="Inbox" :size="24" title="收件箱" />
    </c-badge>
    <c-button @click="count += 1">+1</c-button>
    <c-button @click="count = 0">清零</c-button>
  </c-flex>
</template>
```

:::

## API

### Props

| 属性名        | 说明                                                          | 类型                                                         | 默认值  |
| ------------- | ------------------------------------------------------------- | ------------------------------------------------------------ | ------- |
| count         | 展示数字，0 默认隐藏                                          | `number / string`                                            | —       |
| showZero      | 当数值为 0 时是否展示                                         | `boolean`                                                    | `false` |
| overflowCount | 展示封顶的数字值                                              | `number`                                                     | `99`    |
| dot           | 不展示数字，只有一个小红点                                    | `boolean`                                                    | `false` |
| status        | 状态点的颜色                                                  | `'success' / 'processing' / 'default' / 'error' / 'warning'` | —       |
| text          | 状态点的文字                                                  | `string`                                                     | —       |
| color         | 自定义小圆点颜色                                              | `string`                                                     | —       |
| offset        | 设置徽标数偏移                                                | `[number, number]`                                           | —       |
| ui            | 为指定区域添加类名，可用区域为 `root`、`dot`、`count`、`text` | `Partial<Record<区域名, string>>`                            | —       |
| unstyled      | 是否移除默认外观                                              | `boolean`                                                    | `false` |
| classNames    | 为指定区域添加类名，可用区域为 `root`、`count`、`dot`         | `Partial<Record<区域名, string>>`                            | —       |
| styles        | 设置与 `classNames` 相同区域的内联样式                        | `Partial<Record<区域名, CSSProperties>>`                     | —       |
