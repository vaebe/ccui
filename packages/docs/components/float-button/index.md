# FloatButton 悬浮按钮

固定在视图角落的按钮。

## 基本使用

将常用操作固定在右下角。示例将悬浮范围限制在预览区域内。

:::demo

```vue
<template>
  <div style="position: relative; isolation: isolate; height: 200px; background: var(--ccui-surface)">
    <c-float-button aria-label="帮助" :style="{ insetBlockEnd: '16px', insetInlineEnd: '16px', position: 'absolute' }">
      <template #icon>
        <c-icon name="HelpCircle" />
      </template>
    </c-float-button>
  </div>
</template>
```

:::

## 主色和徽标

使用主色突出常用操作，通过 `badge` 显示待处理数量。

:::demo

```vue
<template>
  <div style="position: relative; isolation: isolate; height: 200px; background: var(--ccui-surface)">
    <c-float-button
      type="primary"
      :badge="5"
      aria-label="通知，5 条未读"
      :style="{ insetBlockEnd: '16px', insetInlineEnd: '16px', position: 'absolute' }"
    >
      <template #icon>
        <c-icon name="Bell" />
      </template>
    </c-float-button>
  </div>
</template>
```

:::

## 方形

将 `shape` 设为 `square`，使用方形按钮。

:::demo

```vue
<template>
  <div style="position: relative; isolation: isolate; height: 200px; background: var(--ccui-surface)">
    <c-float-button
      shape="square"
      aria-label="首页"
      :style="{ insetBlockEnd: '16px', insetInlineEnd: '16px', position: 'absolute' }"
    >
      <template #icon>
        <c-icon name="Home" />
      </template>
    </c-float-button>
  </div>
</template>
```

:::

## 图标按钮

通过 `#icon` slot 放入任意图标组件（推荐 `<c-icon>`）；`description` 同时存在时图标在上、文字在下。`icon` prop 仅适用于 iconfont 类名（无内置字体图标时为空，按需使用）。

:::demo

```vue
<template>
  <div style="position: relative; isolation: isolate; height: 200px; background: var(--ccui-surface)">
    <c-float-button description="帮助" :style="{ insetBlockEnd: '16px', insetInlineEnd: '16px', position: 'absolute' }">
      <template #icon>
        <c-icon name="HelpCircle" :size="20" />
      </template>
    </c-float-button>
    <c-float-button
      type="primary"
      description="客服"
      :style="{ insetBlockEnd: '80px', insetInlineEnd: '16px', position: 'absolute' }"
    >
      <template #icon>
        <c-icon name="Chat" :size="20" />
      </template>
    </c-float-button>
  </div>
</template>
```

:::

## 链接跳转

`href` + `target` 使按钮作为链接使用，例如「联系我们」「打开文档」。

:::demo

```vue
<template>
  <div style="position: relative; isolation: isolate; height: 200px; background: var(--ccui-surface)">
    <c-float-button
      href="https://github.com/vaebe/ccui"
      target="_blank"
      aria-label="打开 CCUI GitHub 文档"
      :style="{ insetBlockEnd: '16px', insetInlineEnd: '16px', position: 'absolute' }"
    >
      <template #icon>
        <c-icon name="FileText" />
      </template>
    </c-float-button>
  </div>
</template>
```

:::

## 悬浮提示

`tooltip` 鼠标 hover 时显示提示文字。

:::demo

```vue
<template>
  <div style="position: relative; isolation: isolate; height: 200px; background: var(--ccui-surface)">
    <c-float-button
      type="primary"
      tooltip="点击查看帮助文档"
      :style="{ insetBlockEnd: '16px', insetInlineEnd: '16px', position: 'absolute' }"
    >
      <template #icon>
        <c-icon name="HelpCircle" />
      </template>
    </c-float-button>
  </div>
</template>
```

:::

## 多按钮组合

当前没有独立 FloatButtonGroup 组件；通过 `inset-*` 偏移叠放多个 FloatButton，构成右下角操作组。

:::demo

```vue
<template>
  <div style="position: relative; isolation: isolate; height: 280px; background: var(--ccui-surface)">
    <c-float-button tooltip="帮助" :style="{ insetBlockEnd: '16px', insetInlineEnd: '16px', position: 'absolute' }">
      <template #icon>
        <c-icon name="HelpCircle" />
      </template>
    </c-float-button>
    <c-float-button tooltip="反馈" :style="{ insetBlockEnd: '80px', insetInlineEnd: '16px', position: 'absolute' }">
      <template #icon>
        <c-icon name="Inbox" />
      </template>
    </c-float-button>
    <c-float-button
      type="primary"
      :badge="3"
      tooltip="新建工单"
      :style="{ insetBlockEnd: '144px', insetInlineEnd: '16px', position: 'absolute' }"
    >
      <template #icon>
        <c-icon name="Add" />
      </template>
    </c-float-button>
  </div>
</template>
```

:::

## 回到顶部

> 滚动到 400px 以下后右下角出现「回到顶部」按钮，点击平滑滚回顶端。

:::demo

```vue
<template>
  <c-back-top />
</template>
```

:::

## 显示阈值

`visibility-height` 控制按钮出现的滚动阈值（默认 400px），`duration` 控制滚回动画时长（默认 450ms）。
`target` 可传选择器、滚动元素、`window`，或返回滚动目标的函数；运行时切换 target 会迁移监听并取消旧容器上的滚动动画。

:::demo

```vue
<template>
  <c-back-top :visibility-height="100" :duration="800" />
  <div style="color: var(--ccui-color-text-tertiary); font-size: 12px">滚动超过 100px 即出现按钮，动画时长 800ms。</div>
</template>
```

:::

## 可访问性与动态效果

- FloatButton 始终使用原生 `<button>` 或 `<a>`。纯图标按钮请通过 `aria-label` 提供操作名称；`tooltip` 只提供原生 `title` 提示，不能替代所有场景下的明确命名。
- 徽标是视觉提示，不会自动加入可访问名称；需要朗读数量时，应把数量包含在 `aria-label` 中。
- BackTop 默认名称为 `Back to top`，可直接传入本地化 `aria-label` 覆盖。系统启用“减少动态效果”时，滚回操作立即完成，并关闭悬浮位移和显隐过渡。

## 返回按钮外观

`shape` / `type` / `icon` 与 FloatButton 一致，可定制按钮外观。

:::demo

```vue
<template>
  <c-back-top type="primary" shape="square" />
</template>
```

:::

## API

### FloatButton Props

| 属性名      | 说明                                                                                     | 类型                              | 默认值      |
| ----------- | ---------------------------------------------------------------------------------------- | --------------------------------- | ----------- |
| shape       | 形状                                                                                     | `'circle' \| 'square'`            | `'circle'`  |
| type        | 类型                                                                                     | `'default' \| 'primary'`          | `'default'` |
| description | 内部文字（与 icon 同时存在时在下方）                                                     | `string`                          | —           |
| icon        | iconfont CSS 类名；推荐改用 `#icon` slot 放 `<c-icon>`                                   | `string`                          | —           |
| badge       | 右上角徽标数                                                                             | `number \| string`                | —           |
| href        | 链接地址                                                                                 | `string`                          | —           |
| target      | 链接 target（`_blank` 等）                                                               | `string`                          | —           |
| tooltip     | 悬浮提示文字                                                                             | `string`                          | —           |
| ui          | 为指定区域添加类名，可用区域为 `root`、`body`、`content`、`icon`、`description`、`badge` | `Partial<Record<区域名, string>>` | —           |
| unstyled    | 是否移除默认外观                                                                         | `boolean`                         | `false`     |

### FloatButton Events

| 事件名 | 说明           | 回调参数              |
| ------ | -------------- | --------------------- |
| click  | 点击按钮时触发 | `(event: MouseEvent)` |

### FloatButton Slots

| 插槽名      | 说明                                            | 作用域参数 |
| ----------- | ----------------------------------------------- | ---------- |
| icon        | 自定义图标（覆盖 `icon` prop，推荐 `<c-icon>`） | —          |
| description | 自定义文字内容（覆盖 `description` prop）       | —          |

### BackTop Props

| 属性名           | 说明                                                             | 类型                                                               | 默认值      |
| ---------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------ | ----------- |
| visibilityHeight | 滚动条到达多少 px 时显示按钮                                     | `number`                                                           | `400`       |
| duration         | 滚回顶部的动画时长（ms）                                         | `number`                                                           | `450`       |
| target           | 监听滚动的目标容器                                               | `string \| HTMLElement \| Window \| (() => HTMLElement \| Window)` | `window`    |
| shape            | 形状                                                             | `'circle' \| 'square'`                                             | `'circle'`  |
| type             | 类型                                                             | `'default' \| 'primary'`                                           | `'default'` |
| icon             | iconfont CSS 类名；推荐改用 `#icon` slot 放 `<c-icon>`           | `string`                                                           | —           |
| ui               | 为指定区域添加类名，可用区域为 `root`、`body`、`content`、`icon` | `Partial<Record<区域名, string>>`                                  | —           |
| unstyled         | 是否移除默认外观                                                 | `boolean`                                                          | `false`     |

### BackTop Events

| 事件名 | 说明                     | 回调参数              |
| ------ | ------------------------ | --------------------- |
| click  | 点击后滚动到目标容器顶部 | `(event: MouseEvent)` |
