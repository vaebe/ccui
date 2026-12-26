# Tabs 选项卡

通过标签切换同一区域内的不同内容。

## 基本使用

使用 `v-model` 绑定当前标签的 `name`，每个标签的名称应唯一。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const activeTab = ref('1')
</script>

<template>
  <c-tabs v-model="activeTab">
    <c-tab label="日程" name="1">上午 10 点参加产品评审。</c-tab>
    <c-tab label="待办" name="2">整理本周的用户反馈。</c-tab>
    <c-tab label="记录" name="3">查看上次会议纪要。</c-tab>
  </c-tabs>
</template>
```

:::

## 卡片式标签

将 `type` 设为 `card`，使用卡片式标签。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const activeTab = ref('1')
</script>

<template>
  <c-tabs v-model="activeTab" type="card">
    <c-tab label="日程" name="1">上午 10 点参加产品评审。</c-tab>
    <c-tab label="待办" name="2">整理本周的用户反馈。</c-tab>
    <c-tab label="记录" name="3">查看上次会议纪要。</c-tab>
  </c-tabs>
</template>
```

:::

## 带边框的卡片

将 `type` 设为 `border-card`，为标签与内容区添加外框。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const activeTab = ref('1')
</script>

<template>
  <c-tabs v-model="activeTab" type="border-card">
    <c-tab label="日程" name="1">上午 10 点参加产品评审。</c-tab>
    <c-tab label="待办" name="2">整理本周的用户反馈。</c-tab>
    <c-tab label="记录" name="3">查看上次会议纪要。</c-tab>
  </c-tabs>
</template>
```

:::

## 自定义标签

使用 `title` 插槽替换默认标签文字。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const activeTab = ref('1')
</script>

<template>
  <c-tabs v-model="activeTab">
    <c-tab label="日程" name="1">
      <template #title
        ><c-space :size="4"><c-icon name="Calendar" />日程</c-space></template
      >
      上午 10 点参加产品评审。</c-tab
    >
    <c-tab label="待办" name="2">整理本周的用户反馈。</c-tab>
    <c-tab label="记录" name="3">查看上次会议纪要。</c-tab>
  </c-tabs>
</template>
```

:::

## 标签位置

通过 `tab-position` 将标签放在内容区的上方、下方或两侧。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const activeTab = ref('1')
const checkedRadio = ref('top')
</script>

<template>
  <c-flex vertical :gap="12">
    <c-radio-group v-model="checkedRadio" direction="row">
      <c-radio label="top"> top </c-radio>
      <c-radio label="right"> right </c-radio>
      <c-radio label="bottom"> bottom </c-radio>
      <c-radio label="left"> left </c-radio>
    </c-radio-group>

    <c-tabs v-model="activeTab" :tab-position="checkedRadio">
      <c-tab label="日程" name="1">上午 10 点参加产品评审。</c-tab>
      <c-tab label="待办" name="2">整理本周的用户反馈。</c-tab>
      <c-tab label="记录" name="3">查看上次会议纪要。</c-tab>
    </c-tabs>
  </c-flex>
</template>
```

:::

## API

### Tabs Props

| 属性名       | 说明                                                | 类型                                  | 默认值  |
| ------------ | --------------------------------------------------- | ------------------------------------- | ------- |
| modelValue   | 绑定值，选中选项卡的 name                           | [ModelValueType](#modelvaluetype)     | `null`  |
| type         | 风格类型                                            | [ITabsType](#itabstype)               | `''`    |
| customWidth  | Tabs 根节点宽度，接受任意 CSS width                 | `string`                              | `''`    |
| cssClass     | Tabs 根节点附加 class                               | `string`                              | `''`    |
| beforeChange | 切换前守卫；返回 `false` 时阻止切换                 | [BeforeChangeType](#beforechangetype) | `null`  |
| tabPosition  | 选项卡所在位置                                      | [ITabPositionType](#itabpositiontype) | `top`   |
| ui           | 为指定区域添加类名，可用区域为 `root`、`nav`、`tab` | `Partial<Record<区域名, string>>`     | —       |
| unstyled     | 是否移除默认外观                                    | `boolean`                             | `false` |

### Tabs Events

| 事件名            | 说明                 | 回调参数                                 |
| ----------------- | -------------------- | ---------------------------------------- |
| update:modelValue | 更新当前标签的绑定值 | `(name: string \| number)`               |
| change            | 切换标签时触发       | `(activeName: string \| number) => void` |

### Tabs Slots

| 插槽名  | 说明          | 作用域参数 |
| ------- | ------------- | ---------- |
| default | 放置 Tab 组件 | —          |

### Tab Props

| 属性名   | 说明                                              | 类型                              | 默认值  |
| -------- | ------------------------------------------------- | --------------------------------- | ------- |
| label    | 选项卡标题                                        | [LabelType](#labeltype)           | —       |
| name     | 与选项卡绑定值 value 对应的标识符，表示选项卡别名 | [NameType](#nametype)             | —       |
| disabled | 是否禁用该选项卡                                  | `boolean`                         | `false` |
| ui       | 为指定区域添加类名，可用区域为 `root`             | `Partial<Record<区域名, string>>` | —       |
| unstyled | 是否移除默认外观                                  | `boolean`                         | `false` |

### Tab Slots

| 插槽名  | 说明       | 作用域参数 |
| ------- | ---------- | ---------- |
| title   | 标签页标题 | —          |
| default | 标签页内容 | —          |

### Types

#### ModelValueType

```ts
export type ModelValueType = string | number | null
```

#### ITabsType

```ts
export type ITabsType = '' | 'card' | 'border-card'
```

#### ITabPositionType

```ts
export type ITabPositionType = 'top' | 'right' | 'bottom' | 'left'
```

#### BeforeChangeType

```ts
export type Active = string | number | null
export type BeforeChangeType = (id: Active) => boolean
```

#### LabelType

```ts
export type LabelType = string | number
```

#### NameType

```ts
export type NameType = string | number
```
