# Button3d 3D按钮

3D 效果按钮，基于 [Building a Magical 3D Button](https://www.joshwcomeau.com/animation/3d-button/) 实现。

## 基本使用

通过 `type` 选择按钮类型，按下按钮查看立体反馈。

:::demo

```vue
<template>
  <c-space wrap>
    <c-button-3d>默认按钮</c-button-3d>
    <c-button-3d type="primary">主要按钮</c-button-3d>
    <c-button-3d type="success">成功按钮</c-button-3d>
    <c-button-3d type="warning">警告按钮</c-button-3d>
    <c-button-3d type="danger">危险按钮</c-button-3d>
    <c-button-3d type="info">信息按钮</c-button-3d>
  </c-space>
</template>
```

:::

## 不同尺寸

使用 `size` 调整组件尺寸。

:::demo

```vue
<template>
  <c-space wrap>
    <c-button-3d size="large">大按钮</c-button-3d>
    <c-button-3d type="primary">默认按钮</c-button-3d>
    <c-button-3d size="small" type="success">小按钮</c-button-3d>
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
    <c-button-3d disabled>禁用按钮</c-button-3d>

    <c-button-3d type="primary" disabled>禁用按钮 primary 状态</c-button-3d>
  </c-space>
</template>
```

:::

## 加载状态

加载状态会保留按钮原有文字，只增加旋转指示并立即禁用按钮，避免操作名称被替换或重复提交。

:::demo

```vue
<template>
  <c-space wrap>
    <c-button-3d loading>加载中</c-button-3d>
    <c-button-3d type="primary" loading>加载中</c-button-3d>
  </c-space>
</template>
```

:::

## 可访问性与动态效果

- 组件始终渲染原生 `<button>`，支持 `button`、`submit`、`reset` 与浏览器默认的 Enter/Space 键盘操作；纯图标内容请通过 `aria-label` 提供名称。
- `disabled` 与 `loading` 都会设置原生 disabled；loading 额外设置 `aria-busy="true"`。
- 系统启用“减少动态效果”时会关闭 3D 位移过渡与 spinner 旋转；强制色模式使用系统色保留按钮边界和焦点位置。

## API

### Props

| 属性名     | 说明                                                                            | 类型                                      | 默认值   |
| ---------- | ------------------------------------------------------------------------------- | ----------------------------------------- | -------- |
| size       | 尺寸                                                                            | [Button3DSizeType](#button3dsizetype)     | `''`     |
| type       | 类型                                                                            | [Button3DType](#button3dtype)             | `''`     |
| disabled   | 是否禁用                                                                        | `boolean`                                 | `false`  |
| loading    | 是否加载中                                                                      | `boolean`                                 | `false`  |
| nativeType | 原生类型                                                                        | [Button3DNativeType](#button3dnativetype) | `button` |
| ui         | 为指定区域添加类名，可用区域为 `root`、`front`、`edge`、`shadow`、`loadingIcon` | `Partial<Record<区域名, string>>`         | —        |
| unstyled   | 是否移除默认外观                                                                | `boolean`                                 | `false`  |

### Events

| 事件名 | 说明                                             | 回调参数              |
| ------ | ------------------------------------------------ | --------------------- |
| click  | 点击时触发；disabled 或 loading 状态下不会触发。 | `(event: MouseEvent)` |

### Slots

| 插槽名      | 说明           | 作用域参数 |
| ----------- | -------------- | ---------- |
| default     | 按钮内容       | —          |
| loadingIcon | 自定义加载图标 | —          |

### Types

#### Button3DType

```ts
// '' 使用默认灰色 3D 基态，不添加色型 modifier
export type Button3DType = '' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info'
```

#### Button3DSizeType

```ts
// '' 使用组件默认高度与字号，不添加尺寸 modifier
export type Button3DSizeType = '' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'large' | 'default' | 'small'
```

#### Button3DNativeType

```ts
export type Button3DNativeType = 'button' | 'submit' | 'reset'
```
