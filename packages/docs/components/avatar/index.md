# Avatar 头像

代表用户或对象的图标，支持图片、文字、自定义文本。

## 基本使用

最简单的方式 —— 传 `name`，组件按规则提取最后/前两个字符。

:::demo

```vue
<template>
  <c-space wrap>
    <c-avatar name="张三" />
    <c-avatar name="李四" />
    <c-avatar name="lihua" />
    <c-avatar name="hua li" />
  </c-space>
</template>
```

:::

## 不同尺寸

`width` / `height` 控制头像大小（单位 px）。

:::demo

```vue
<template>
  <c-space wrap>
    <c-avatar :width="24" :height="24" name="张三" />
    <c-avatar :width="32" :height="32" name="张三" />
    <c-avatar :width="40" :height="40" name="张三" />
    <c-avatar :width="56" :height="56" name="张三" />
  </c-space>
</template>
```

:::

## 方形头像

`is-round=false` 渲染为方形，常用于品牌、产品图标。

:::demo

```vue
<template>
  <c-space wrap>
    <c-avatar name="张三" :is-round="false" />
    <c-avatar :width="40" :height="40" name="hua li" :is-round="false" />
  </c-space>
</template>
```

:::

## 图片头像

`img-src` 指定图片地址。图片加载失败时回退到文字。`fit` 控制图片填充方式（同 CSS `object-fit`）。

:::demo

```vue
<template>
  <c-space wrap>
    <c-avatar name="刘武" img-src="https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg" />
    <c-avatar
      name="刘武"
      fit="contain"
      img-src="https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg"
    />
    <c-avatar name="孙六" :is-round="false" img-src="https://invalid-url.example/x.png" />
  </c-space>
</template>
```

:::

## 自定义显示文字

`custom-text` 优先级高于 `name`，按原文展示，不做提取。

:::demo

```vue
<template>
  <c-space wrap>
    <c-avatar name="李六" custom-text="王二" />
    <c-avatar name="anything" custom-text="VIP" />
  </c-space>
</template>
```

:::

## 性别配色

`gender` 影响默认背景色。

:::demo

```vue
<template>
  <c-space wrap>
    <c-avatar name="女用户" gender="female" />
    <c-avatar name="男用户" gender="male" />
    <c-avatar name="未知" />
  </c-space>
</template>
```

:::

## 自定义头像文字

使用 `custom-text` 显示姓名首字母、团队简称或身份标记。

:::demo

```vue
<template>
  <c-space>
    <c-avatar custom-text="林" gender="male" />
    <c-avatar custom-text="AI" />
    <c-avatar custom-text="VIP" gender="female" />
    <c-avatar custom-text="设计" :width="48" :height="48" />
  </c-space>
</template>
```

:::

## 加载失败回退

`img-src` 加载失败时，自动回退到文字头像（`custom-text` > `name` 的字符提取）。

:::demo

```vue
<template>
  <c-space wrap>
    <c-avatar name="张三" img-src="https://invalid-url.example/x.png" />
    <c-avatar custom-text="VIP" img-src="https://still-invalid.example/y.jpg" gender="female" />
    <c-avatar name="default fallback" img-src="https://broken.example/z.png" :is-round="false" />
  </c-space>
</template>
```

:::

## 显示规则

- 优先级：`imgSrc > customText > name`
- 文字提取规则：
  1. 中文开头：取最后两个字符
  2. 英文开头：取前两个字符
  3. 多个英文名连用：取每个英文名的首字母
  4. 非中英文开头：取前两个字符

## API

### Props

| 属性名     | 说明                                                           | 类型                                                       | 默认值  |
| ---------- | -------------------------------------------------------------- | ---------------------------------------------------------- | ------- |
| name       | 用于生成头像文字（可不传，回退到默认占位）                     | `string`                                                   | —       |
| gender     | 影响默认背景色                                                 | `'male' \| 'female' \| string`                             | —       |
| width      | 宽度（px）                                                     | `number`                                                   | `36`    |
| height     | 高度（px）                                                     | `number`                                                   | `36`    |
| isRound    | 是否圆形                                                       | `boolean`                                                  | `true`  |
| imgSrc     | 自定义图片                                                     | `string`                                                   | —       |
| customText | 自定义文字（不做提取）                                         | `string`                                                   | —       |
| fit        | 图片填充方式                                                   | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `cover` |
| ui         | 为指定区域添加类名，可用区域为 `root`、`image`、`text`、`icon` | `Partial<Record<区域名, string>>`                          | —       |
| unstyled   | 是否移除默认外观                                               | `boolean`                                                  | `false` |
| classNames | 为指定区域添加类名，可用区域为 `root`、`image`、`text`         | `Partial<Record<区域名, string>>`                          | —       |
| styles     | 设置与 `classNames` 相同区域的内联样式                         | `Partial<Record<区域名, CSSProperties>>`                   | —       |

`customText` 会原样显示，适合短文本或 Emoji。图片的 `alt` 优先采用 `customText`，其次采用 `name`；需要更具体的无障碍名称时，可直接向组件传入 `aria-label`。
