# Button 按钮

点击按钮发起操作，例如保存、提交或取消。

## 基本使用

使用 `type` 区分主要操作、次要操作和危险操作。

:::demo

```vue
<template>
  <c-space wrap>
    <c-button>默认按钮</c-button>
    <c-button type="primary">主要按钮</c-button>
    <c-button type="success">成功按钮</c-button>
    <c-button type="warning">警告按钮</c-button>
    <c-button type="danger">危险按钮</c-button>
    <c-button type="info">信息按钮</c-button>
    <c-button type="text">文字按钮</c-button>
  </c-space>
</template>
```

:::

## 不同尺寸

默认使用 md。small、default、large 仍可用，分别对应 sm、md、lg。

:::demo

```vue
<template>
  <c-space wrap>
    <c-button v-for="size in ['xs', 'sm', 'md', 'lg', 'xl']" :key="size" :size="size">{{ size }}</c-button>
  </c-space>
</template>
```

:::

## 禁用状态

设置 `disabled` 后，用户无法操作该控件。

:::demo

```vue
<template>
  <c-space wrap>
    <c-button disabled>默认按钮</c-button>
    <c-button type="primary" disabled>主要按钮</c-button>
    <c-button type="success" disabled>成功按钮</c-button>
    <c-button type="warning" disabled>警告按钮</c-button>
    <c-button type="danger" disabled>危险按钮</c-button>
    <c-button type="info" disabled>信息按钮</c-button>
    <c-button type="text" disabled>文字按钮</c-button>
  </c-space>
</template>
```

:::

## 圆角按钮

设置 `round` 使按钮两端呈圆弧形。

:::demo

```vue
<template>
  <c-space wrap>
    <c-button type="primary" round>圆角按钮</c-button>
    <c-button type="success" round>圆角按钮</c-button>
    <c-button type="warning" size="small" round>小型圆角</c-button>
  </c-space>
</template>
```

:::

## 圆形按钮

设置 `circle` 创建圆形按钮。只有图标时，请用 `aria-label` 说明操作。

:::demo

```vue
<script setup lang="ts">
import { ArrowUp, Check, Copy } from '@vaebe/ccui-icons'
</script>

<template>
  <c-space wrap>
    <c-button type="primary" circle aria-label="发送">
      <template #icon>
        <ArrowUp />
      </template>
    </c-button>

    <c-button type="success" circle aria-label="确认">
      <template #icon>
        <Check />
      </template>
    </c-button>

    <c-button type="warning" size="small" circle aria-label="复制">
      <template #icon>
        <Copy />
      </template>
    </c-button>
  </c-space>
</template>
```

:::

## 朴素按钮

设置 `plain` 降低按钮背景的视觉强调。

:::demo

```vue
<template>
  <c-space wrap>
    <c-button type="primary" plain>朴素按钮</c-button>
    <c-button type="success" plain>朴素按钮</c-button>
    <c-button type="warning" plain>朴素按钮</c-button>
    <c-button type="danger" plain>朴素按钮</c-button>
    <c-button type="info" plain>朴素按钮</c-button>
  </c-space>
</template>
```

:::

## 加载状态

将 `loading` 绑定到提交状态，防止重复点击。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const loading = ref(false)
const handleClick = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 2000)
}
</script>

<template>
  <c-space wrap>
    <c-button type="primary" loading>加载中</c-button>
    <c-button type="success" loading>提交中</c-button>
    <c-button type="primary" :loading="loading" @click="handleClick">点击加载</c-button>
  </c-space>
</template>
```

:::

## 图标按钮

通过 `#icon` 插槽放入内置图标。使用 `icon-position="end"` 把图标放在文字右侧。纯图标按钮需要用 `aria-label` 说明操作。

:::demo

```vue
<template>
  <c-space wrap>
    <c-button type="primary">
      <template #icon><c-icon name="Add" /></template>
      添加
    </c-button>
    <c-button>
      <template #icon><c-icon name="Edit" /></template>
      编辑
    </c-button>
    <c-button danger>
      <template #icon><c-icon name="Delete" /></template>
      删除
    </c-button>
    <c-button icon-position="end">
      下一步
      <template #icon><c-icon name="ArrowRight" /></template>
    </c-button>
    <c-button circle aria-label="搜索">
      <template #icon><c-icon name="Search" /></template>
    </c-button>
  </c-space>
</template>
```

:::

## 自定义颜色

`color` 接受任意 CSS color 字符串。实心 type（`primary`/`success`/`warning`/`danger`/`info`）注入 `background-color + border-color`；描边 type（`''`/`default`/`dashed`）注入 `color + border-color`；`text`/`link` 仅注入 `color`。hover/active 联动由使用方用 CSS class 自兜底。

:::demo

```vue
<template>
  <c-space wrap>
    <c-button type="primary" color="#722ed1">实心紫</c-button>
    <c-button type="success" color="#13c2c2">青色 success</c-button>
    <c-button color="#fa541c">描边橙</c-button>
    <c-button type="dashed" color="#eb2f96">描边粉</c-button>
    <c-button type="text" color="#1677ff">文字蓝</c-button>
    <c-button type="link" color="#52c41a">链接绿</c-button>
  </c-space>
</template>
```

:::

## 按钮组

用 `c-button-group` 将相关操作放在一起，通过 `size` 统一设置组内按钮的尺寸。

:::demo

```vue
<template>
  <c-button-group size="sm" aria-label="预览导航">
    <c-button>上一页</c-button>
    <c-button>下一页</c-button>
  </c-button-group>
</template>
```

:::

## API

### Button Props

| 属性名          | 说明                                                                                                                    | 类型                                                    | 默认值   |
| --------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | -------- |
| size            | 尺寸                                                                                                                    | [ButtonSizeType](#buttonsizetype)                       | —        |
| type            | 类型：`'primary' \| 'default' \| 'dashed' \| 'link' \| 'text'`，加语义色 `'success' \| 'warning' \| 'danger' \| 'info'` | [ButtonType](#buttontype)                               | —        |
| plain           | 朴素按钮：背景透明，文字与边框跟主色                                                                                    | `boolean`                                               | `false`  |
| round           | 圆角按钮                                                                                                                | `boolean`                                               | `false`  |
| circle          | 圆形按钮（常用于纯图标场景）                                                                                            | `boolean`                                               | `false`  |
| nativeType      | 原生 `<button>` 的 type 属性                                                                                            | [ButtonNativeType](#buttonnativetype)                   | `button` |
| danger          | 危险按钮（与 `type` 任意值叠加，渲染 `--dangerous` 类）                                                                 | `boolean`                                               | `false`  |
| ghost           | 幽灵按钮（透明背景 + 描边色）                                                                                           | `boolean`                                               | `false`  |
| block           | 撑满父宽度                                                                                                              | `boolean`                                               | `false`  |
| autoInsertSpace | 两个 CJK 字符之间自动插入空格                                                                                           | `boolean`                                               | `true`   |
| href            | 设置后用原生 `<a>` 渲染并保留链接键盘语义                                                                               | `string`                                                | —        |
| target          | 配合 `href` 透传 `target`                                                                                               | `string`                                                | —        |
| icon            | 图标类名。使用内置 SVG 图标时，推荐通过 `#icon` 插槽传入                                                                | `string`                                                | —        |
| iconPosition    | 图标位置                                                                                                                | `'start' \| 'end'`                                      | `start`  |
| disabled        | 是否为禁用状态                                                                                                          | `boolean`                                               | `false`  |
| autofocus       | 原生 autofocus 属性                                                                                                     | `boolean`                                               | `false`  |
| loading         | 加载状态；对象形 `delay` 仅推迟图标显示，点击与表单提交会立即禁用；支持自定义 `icon`                                    | `boolean \| { delay?: number; icon?: VNode \| string }` | `false`  |
| color           | 自定义按钮颜色（任意 CSS color 字符串）；实心型 type 注入 bg + border；描边型注入 color + border；text/link 仅 color    | `string`                                                | —        |
| ui              | 为指定区域添加类名，可用区域为 `root`、`content`、`icon`、`loadingIcon`                                                 | `Partial<Record<区域名, string>>`                       | —        |
| unstyled        | 是否移除默认外观                                                                                                        | `boolean`                                               | `false`  |

### Button Events

| 事件名 | 说明                                             | 回调参数              |
| ------ | ------------------------------------------------ | --------------------- |
| click  | 点击时触发；禁用或加载状态下不会触发组件点击事件 | `(event: MouseEvent)` |

### Button Slots

| 插槽名      | 说明           | 作用域参数 |
| ----------- | -------------- | ---------- |
| default     | 按钮内容       | —          |
| icon        | 自定义图标组件 | —          |
| loadingIcon | 自定义加载图标 | —          |

### ButtonGroup Props

组支持 `class`、`ui.root` 和 `--ccui-button-group-gap`。设置 `unstyled` 可同时关闭组内普通和 3D 按钮的默认外观。

`ButtonGroup`（`<c-button-group>`）：按钮组，向子按钮注入 `size` / `disabled`，并让相邻边框对齐。需要向辅助技术说明用途时，可直接传入 `aria-label`。

| 属性名   | 说明                                       | 类型                              | 默认值    |
| -------- | ------------------------------------------ | --------------------------------- | --------- |
| size     | 注入给所有子按钮（子按钮显式 prop 仍优先） | [ButtonSizeType](#buttonsizetype) | `default` |
| disabled | 注入给所有子按钮                           | `boolean`                         | `false`   |
| ui       | 为指定区域添加类名，可用区域为 `root`      | `Partial<Record<区域名, string>>` | —         |
| unstyled | 是否移除默认外观                           | `boolean`                         | `false`   |

### Types

#### ButtonType

```ts
export type ButtonType =
  // 标准取值
  | 'primary'
  | 'default'
  | 'dashed'
  | 'link'
  | 'text'
  // 语义色快捷
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
```

#### ButtonSizeType

```ts
export type ButtonSizeType = '' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'large' | 'default' | 'small'
```

#### ButtonNativeType

```ts
export type ButtonNativeType = 'button' | 'submit' | 'reset'
```
