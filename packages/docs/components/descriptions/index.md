# Descriptions 描述列表

成组展示多个只读字段，常用于详情页 / 资料卡。

## 基本使用

`items` 描述每条字段；默认 `column=3` 三列均分。

:::demo

```vue
<template>
  <c-descriptions
    title="用户信息"
    :items="[
      { label: '用户名', value: 'Alice' },
      { label: '电话', value: '13888888888' },
      { label: '住址', value: '北京' },
      { label: '余额', value: '¥168.00' },
      { label: '会员', value: '黄金' },
      { label: '状态', value: '在线' },
    ]"
  />
</template>
```

:::

## 带边框

`bordered` 切换为表格风格，每个 cell 都带边框，便于阅读。

:::demo

```vue
<template>
  <c-descriptions
    title="订阅详情"
    bordered
    :column="2"
    :items="[
      { label: '产品', value: 'Cloud DB' },
      { label: '订阅', value: 'Pro' },
      { label: '账单', value: '¥99/月' },
      { label: '到期', value: '2026-12-31' },
    ]"
  />
</template>
```

:::

## 控制列数

`column` 设置每行的列数，`span` 设置单项占用的列数。下例中收件地址独占一行，上一行的电话会自动填满剩余两列。

:::demo

```vue
<template>
  <c-descriptions
    bordered
    :column="3"
    :items="[
      { label: '订单号', value: '#202504-001', span: 2 },
      { label: '状态', value: '已发货' },
      { label: '收件人', value: '张三' },
      { label: '电话', value: '13800001234' },
      { label: '收件地址', value: '北京市朝阳区某街某号 12-3-4', span: 3 },
    ]"
  />
</template>
```

:::

## 不同尺寸

`size`：`small` / `default` / `middle`，影响 padding 和字号。

:::demo

```vue
<template>
  <p style="color: var(--ccui-color-text-secondary); margin: 0 0 6px">small</p>
  <c-descriptions
    bordered
    size="small"
    :column="3"
    :items="[
      { label: 'A', value: '1' },
      { label: 'B', value: '2' },
      { label: 'C', value: '3' },
    ]"
  />

  <p style="color: var(--ccui-color-text-secondary); margin: 16px 0 6px">default</p>
  <c-descriptions
    bordered
    :column="3"
    :items="[
      { label: 'A', value: '1' },
      { label: 'B', value: '2' },
      { label: 'C', value: '3' },
    ]"
  />

  <p style="color: var(--ccui-color-text-secondary); margin: 16px 0 6px">middle</p>
  <c-descriptions
    bordered
    size="middle"
    :column="3"
    :items="[
      { label: 'A', value: '1' },
      { label: 'B', value: '2' },
      { label: 'C', value: '3' },
    ]"
  />
</template>
```

:::

## 纵向布局

`layout="vertical"` 把"标签 / 值"上下排，常用于较长内容。

:::demo

```vue
<template>
  <c-descriptions
    title="商品详情"
    layout="vertical"
    bordered
    :column="3"
    :items="[
      { label: '商品名', value: 'Cloud Database 高级版' },
      { label: '版本', value: 'v3.2.4' },
      { label: 'SLA', value: '99.95%' },
    ]"
  />
</template>
```

:::

## 字段标签与内容格式

`colon=false` 隐藏冒号；每项可单独传 `labelStyle` / `contentStyle`。

:::demo

```vue
<template>
  <c-descriptions
    :colon="false"
    :column="2"
    :items="[
      {
        label: '用户名',
        value: 'Alice',
        labelStyle: { color: 'var(--ccui-primary)', fontWeight: 600 },
      },
      {
        label: '余额',
        value: '¥168.00',
        contentStyle: { color: 'var(--ccui-success)', fontWeight: 700 },
      },
    ]"
  />
</template>
```

:::

## API

### Props

| 属性名   | 说明                                                                                                         | 类型                               | 默认值         |
| -------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------- | -------------- |
| title    | 顶部标题                                                                                                     | `string`                           | `''`           |
| extra    | 标题右端附加内容                                                                                             | `string`                           | `''`           |
| bordered | 表格风格的边框                                                                                               | `boolean`                          | `false`        |
| column   | 列数                                                                                                         | `number`                           | `3`            |
| size     | 尺寸                                                                                                         | `'small' \| 'default' \| 'middle'` | `'default'`    |
| layout   | label / value 排布                                                                                           | `'horizontal' \| 'vertical'`       | `'horizontal'` |
| colon    | 显示冒号                                                                                                     | `boolean`                          | `true`         |
| items    | 描述项数据                                                                                                   | `CDescriptionsItem[]`              | —              |
| ui       | 为指定区域添加类名，可用区域为 `root`、`header`、`title`、`extra`、`view`、`row`、`cell`、`label`、`content` | `Partial<Record<区域名, string>>`  | —              |
| unstyled | 是否移除默认外观                                                                                             | `boolean`                          | `false`        |

### Types

#### DescriptionsItem

| 字段         | 说明             | 类型               |
| ------------ | ---------------- | ------------------ |
| label        | 标签             | `string`           |
| value        | 值               | `string \| number` |
| span         | 跨列数（默认 1） | `number`           |
| labelStyle   | 单项 label 样式  | `CSSProperties`    |
| contentStyle | 单项内容样式     | `CSSProperties`    |

`id`、`aria-*`、`data-*` 等原生属性会透传到根节点。`column` 和 `span` 应使用正整数；无效值会按 1 列处理。
