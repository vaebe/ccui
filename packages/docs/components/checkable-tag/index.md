# CcCheckableTag 可勾选标签

可勾选切换的标签，作为独立顶层组件存在（不挂在 Tag 命名空间下）。配套 `CcCheckableTagGroup` 容器组件支持多选。

## 何时使用

- 需要标签形态的开关 / 多选筛选（如话题标签、兴趣分类）。
- 替代 Checkbox 的轻量场景。

## 单独使用

`v-model:checked` 受控；点击 / Space / Enter 切换。

:::demo

```vue
<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const checked = ref(false)
    return { checked }
  },
})
</script>

<template>
  <cc-checkable-tag v-model:checked="checked">前端</cc-checkable-tag>
  <span style="margin-left: 16px">当前：{{ checked ? '已选' : '未选' }}</span>
</template>
```

:::

## 多选 group（options 模式）

`CcCheckableTagGroup` 配合 `options` 声明式渲染。

:::demo

```vue
<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const selected = ref(['vue'])
    const options = [
      { label: 'Vue', value: 'vue' },
      { label: 'React', value: 'react' },
      { label: 'Svelte', value: 'svelte' },
      { label: 'Solid', value: 'solid', disabled: true },
    ]
    return { selected, options }
  },
})
</script>

<template>
  <cc-checkable-tag-group v-model="selected" :options="options" />
  <div style="margin-top: 8px">已选：{{ selected.join(', ') || '空' }}</div>
</template>
```

:::

## 多选 group（默认 slot 模式）

也可以在默认 slot 里直接放 `<cc-checkable-tag :value="...">`，由 group 自动接管勾选状态。

:::demo

```vue
<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const selected = ref([])
    return { selected }
  },
})
</script>

<template>
  <cc-checkable-tag-group v-model="selected">
    <cc-checkable-tag value="cn">中国</cc-checkable-tag>
    <cc-checkable-tag value="us">美国</cc-checkable-tag>
    <cc-checkable-tag value="jp">日本</cc-checkable-tag>
  </cc-checkable-tag-group>
</template>
```

:::

## 最大勾选数

`maxCount` 达到上限后未勾选项的 click 被忽略；已勾选项仍可取消。

:::demo

```vue
<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const selected = ref([])
    const options = [
      { label: 'A', value: 'a' },
      { label: 'B', value: 'b' },
      { label: 'C', value: 'c' },
      { label: 'D', value: 'd' },
    ]
    return { selected, options }
  },
})
</script>

<template>
  <cc-checkable-tag-group v-model="selected" :options="options" :max-count="2" />
  <div style="margin-top: 8px">最多 2 个：{{ selected.join(', ') || '空' }}</div>
</template>
```

:::

## 禁用整个 group

:::demo

```vue
<template>
  <cc-checkable-tag-group
    :model-value="['a']"
    :options="[
      { label: 'A', value: 'a' },
      { label: 'B', value: 'b' },
    ]"
    disabled
  />
</template>
```

:::

## 尺寸

:::demo

```vue
<template>
  <cc-checkable-tag-group
    size="lg"
    :options="[
      { label: '大', value: '1' },
      { label: '号', value: '2' },
    ]"
  />
  <cc-checkable-tag-group
    :options="[
      { label: '默', value: '1' },
      { label: '认', value: '2' },
    ]"
    style="margin-top: 8px"
  />
  <cc-checkable-tag-group
    size="sm"
    :options="[
      { label: '小', value: '1' },
      { label: '号', value: '2' },
    ]"
    style="margin-top: 8px"
  />
</template>
```

:::

## CcCheckableTag 参数

| 参数     | 类型             | 默认  | 说明                                        |
| -------- | ---------------- | ----- | ------------------------------------------- |
| checked  | boolean          | --    | 受控勾选状态；group 模式下由 group 注入决定 |
| value    | string \| number | --    | group 模式下匹配 group 的 modelValue        |
| disabled | boolean          | false | 是否禁用                                    |

## CcCheckableTag 事件

| 事件名         | 参数    | 说明                                |
| -------------- | ------- | ----------------------------------- |
| update:checked | boolean | v-model:checked（仅独立使用时触发） |
| change         | boolean | 状态切换（仅独立使用时触发）        |

## CcCheckableTag 插槽

| 插槽名  | 说明         |
| ------- | ------------ |
| default | 标签文本内容 |

## CcCheckableTagGroup 参数

| 参数       | 类型                                                                    | 默认    | 说明                                        |
| ---------- | ----------------------------------------------------------------------- | ------- | ------------------------------------------- |
| modelValue | (string \| number)[]                                                    | []      | 已勾选值列表（v-model）                     |
| options    | CheckableTagOption[]                                                    | --      | 声明式选项 `{ label, value, disabled? }`    |
| disabled   | boolean                                                                 | false   | 是否禁用整个 group                          |
| maxCount   | number                                                                  | --      | 最大勾选数量；达上限后未勾选项 click 被忽略 |
| size       | `xs` \| `sm` \| `md` \| `lg` \| `xl` \| 'large' \| 'default' \| 'small' | default | 子标签尺寸                                  |

## CcCheckableTagGroup 事件

| 事件名            | 参数                 | 说明     |
| ----------------- | -------------------- | -------- |
| update:modelValue | (string \| number)[] | v-model  |
| change            | (string \| number)[] | 选中变化 |

## CcCheckableTagGroup 插槽

| 插槽名  | 说明                                                         |
| ------- | ------------------------------------------------------------ |
| default | 内嵌 `<cc-checkable-tag :value="...">` 子标签，由 group 接管 |

## 键盘与样式定制

按空格或 Enter 切换当前标签，长按只切换一次。单项支持 `ui.root`，组支持 `ui.root` 和 `ui.item`，后者同时适用于选项数组和插槽。可用 `--ccui-choice-accent` 修改选中背景。

`size` 支持 `xs`、`sm`、`md`、`lg` 和 `xl`，默认使用中号。根节点可直接传 `class`。设置 `unstyled` 可关闭默认配色和装饰，保留布局、交互和键盘焦点。
