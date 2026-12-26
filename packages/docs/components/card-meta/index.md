# CardMeta 卡片元信息

在卡片中排列头像、标题和描述。

## 基本使用

`title` / `description` 是字符串 prop，也可以用同名 slot 完全自定义。

:::demo

```vue
<template>
  <c-card style="width: 320px">
    <c-card-meta title="人称的太阳" description="来自瑞典斯德哥尔摩的乐队 Mando Diao" />
  </c-card>
</template>
```

:::

## 带头像

`avatar` slot 用于左侧头像。

:::demo

```vue
<template>
  <c-card style="width: 320px">
    <c-card-meta title="Mando Diao" description="瑞典摇滚乐队">
      <template #avatar>
        <c-avatar name="MD" :width="48" :height="48" />
      </template>
    </c-card-meta>
  </c-card>
</template>
```

:::

## 自定义标题和描述

需要标题旁带图标或描述里带富文本时用 slot。

:::demo

```vue
<template>
  <c-card style="width: 360px">
    <c-card-meta>
      <template #title>
        <span><c-icon name="Clock" :size="14" /> 限时活动</span>
      </template>
      <template #description>
        <span>距结束还有 <b style="color: var(--ccui-error)">3 小时</b></span>
      </template>
    </c-card-meta>
  </c-card>
</template>
```

:::

## API

### Props

| 属性名      | 说明                                                                              | 类型                              | 默认值  |
| ----------- | --------------------------------------------------------------------------------- | --------------------------------- | ------- |
| title       | 标题文字（slot 优先）                                                             | `string`                          | `''`    |
| description | 描述文字（slot 优先）                                                             | `string`                          | `''`    |
| ui          | 为指定区域添加类名，可用区域为 `root`、`avatar`、`detail`、`title`、`description` | `Partial<Record<区域名, string>>` | —       |
| unstyled    | 是否移除默认外观                                                                  | `boolean`                         | `false` |

### Slots

| 插槽名      | 说明       | 作用域参数 |
| ----------- | ---------- | ---------- |
| avatar      | 左侧头像区 | —          |
| title       | 标题区     | —          |
| description | 描述区     | —          |
