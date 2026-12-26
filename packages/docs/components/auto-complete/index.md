# AutoComplete 自动完成

根据输入内容提供候选项。用户可以选择建议，也可以保留自己输入的文字。

## 基本使用

`v-model` 绑定输入值，`options` 提供候选项。`options` 可以是 `string[]` 或 `{ value, label, disabled? }[]`。

候选列表不支持虚拟滚动，数据量较大时建议先筛选再展示。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
const options = ['张三', '李四', '王五', '赵六']
</script>

<template>
  <c-auto-complete size="md" :ui="{ popup: 'suggestions' }" v-model="value" :options="options" placeholder="输入名字" />
  <div style="margin-top: 8px; color: var(--ccui-color-text-tertiary)">value: {{ value }}</div>
</template>
```

:::

## 自定义选项格式

提供 `{ value, label, disabled }` 形态可以独立控制 value 和显示文本，并禁用某项。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
const options = [
  { value: 'gmail.com', label: '@gmail.com' },
  { value: 'outlook.com', label: '@outlook.com' },
  { value: 'qq.com', label: '@qq.com' },
  { value: 'banned.com', label: '@banned.com', disabled: true },
]
</script>

<template>
  <c-auto-complete v-model="value" :options="options" placeholder="输入邮箱后缀" allow-clear />
</template>
```

:::

## 过滤逻辑

`filter-option` 控制候选项过滤：

- `true`（默认）：按 label 包含输入内容（不区分大小写）
- `false`：不过滤，全量展示
- `function`：自定义过滤函数 `(input, option) => boolean`

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const v1 = ref('')
const v2 = ref('')
const v3 = ref('')
const fruits = ['Apple', 'Banana', 'Cherry', 'Durian']

function startsWith(input: string, option: { value: string }) {
  return String(option.value).toLowerCase().startsWith(input.toLowerCase())
}
</script>

<template>
  <c-flex vertical align="flex-start" :gap="12">
    <c-auto-complete v-model="v1" :options="fruits" placeholder="默认 includes" />
    <c-auto-complete v-model="v2" :options="fruits" :filter-option="false" placeholder="不过滤" />
    <c-auto-complete v-model="v3" :options="fruits" :filter-option="startsWith" placeholder="startsWith 自定义" />
  </c-flex>
</template>
```

:::

## 大小写敏感

`case-sensitive=true` 让默认过滤区分大小写。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <c-auto-complete v-model="value" :options="['Apple', 'apple', 'APPLE']" case-sensitive placeholder="case-sensitive" />
</template>
```

:::

## 不同尺寸

使用 `size` 调整组件尺寸。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const v = ref('')
const opts = ['Apple', 'Banana', 'Cherry']
</script>

<template>
  <c-flex vertical align="flex-start" :gap="12">
    <c-auto-complete v-model="v" :options="opts" size="small" placeholder="small" />
    <c-auto-complete v-model="v" :options="opts" placeholder="default" />
    <c-auto-complete v-model="v" :options="opts" size="large" placeholder="large" />
  </c-flex>
</template>
```

:::

## 表单联动

放进 `c-form-item` 内时，`status` 会自动跟随 `FormItem` 的校验状态。

:::demo

```vue
<script setup lang="ts">
import { reactive, ref } from 'vue'

const form = reactive({ keyword: '' })
const formRef = ref<{ validate: () => Promise<boolean> } | null>(null)
const rules = { keyword: [{ required: true, message: '请输入关键词', trigger: 'change' }] }
</script>

<template>
  <c-form ref="formRef" :model="form" :rules="rules" :label-col="{ span: 4 }" :wrapper-col="{ span: 20 }">
    <c-form-item name="keyword" label="关键词" prop="keyword">
      <c-auto-complete v-model="form.keyword" :options="['vue', 'react', 'svelte']" allow-clear />
    </c-form-item>
    <c-flex justify="flex-end">
      <c-button type="primary" @click="formRef?.validate()">校验</c-button>
    </c-flex>
  </c-form>
</template>
```

:::

## 弹层容器

把面板挂到 `document.body` 或自定义容器，避开 overflow 滚动裁切。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const v = ref('')
</script>

<template>
  <c-auto-complete v-model="v" :options="['Apple', 'Banana', 'Cherry']" popup-append-to-body />
</template>
```

:::

## 外观变体

录入组件统一 `variant` 形态。四档：`outlined`（默认）/ `filled` / `borderless` / `underlined`。

:::demo

```vue
<template>
  <div style="margin-bottom: 12px">
    <c-segmented v-model="variant" :options="['outlined', 'filled', 'borderless', 'underlined']" />
  </div>
  <c-auto-complete v-model="value" :variant="variant" :options="opts" placeholder="输入查看补全" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
const variant = ref('outlined')
const value = ref('')
const opts = ['gmail.com', 'qq.com', '163.com']
</script>
```

:::

## API

### Props

| 属性名                   | 说明                                                              | 类型                                                       | 默认值                    |
| ------------------------ | ----------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------- |
| modelValue               | 当前输入值，支持 `v-model`                                        | `string \| number \| null`                                 | —                         |
| defaultValue             | 非受控初始值                                                      | `string \| number`                                         | `''`                      |
| options                  | 候选项；string/number 形态的 label = value                        | `(string \| number \| { value, label?, disabled? })[]`     | `[]`                      |
| placeholder              | 占位文案                                                          | `string`                                                   | —                         |
| disabled                 | 是否禁用                                                          | `boolean`                                                  | `false`                   |
| readonly                 | 是否只读；只读时不打开候选浮层                                    | `boolean`                                                  | `false`                   |
| allowClear               | 显示一键清空按钮                                                  | `boolean`                                                  | `false`                   |
| clearIcon                | 自定义清除图标，也可使用 `clearIcon` 插槽                         | `string \| VNode`                                          | —                         |
| size                     | 输入框尺寸                                                        | `xs / sm / md / lg / xl`                                   | `'default'`               |
| status                   | 校验状态；置于 `FormItem` 时自动继承                              | `'' \| 'error' \| 'warning' \| 'success' \| 'validating'`  | `''`                      |
| filterOption             | 过滤逻辑                                                          | `boolean \| (input, option) => boolean`                    | `true`                    |
| caseSensitive            | 是否区分大小写（仅默认 includes 过滤生效）                        | `boolean`                                                  | `false`                   |
| notFoundContent          | 空数据占位                                                        | `string`                                                   | `暂无数据`                |
| placement                | 浮层方位                                                          | `'bottomLeft' \| 'bottomRight' \| 'topLeft' \| 'topRight'` | `'bottomLeft'`            |
| popupClassName           | 浮层根元素自定义 class                                            | `string`                                                   | —                         |
| popupAppendToBody        | Teleport 到 `document.body`                                       | `boolean`                                                  | `false`                   |
| getPopupContainer        | 自定义浮层挂载点，优先级高于 `popupAppendToBody`                  | `(trigger: HTMLElement \| null) => HTMLElement \| null`    | —                         |
| transitionName           | 浮层过渡名                                                        | `string`                                                   | `ccui-auto-complete-fade` |
| popupMaxHeight           | 浮层最大高度（px）                                                | `number`                                                   | `256`                     |
| defaultActiveFirstOption | 打开浮层时是否默认高亮第一项                                      | `boolean`                                                  | `false`                   |
| backfill                 | 键盘导航时是否把高亮项 label 写回 input                           | `boolean`                                                  | `false`                   |
| searchDebounce           | 搜索防抖延迟（毫秒），`0` 不防抖                                  | `number`                                                   | `0`                       |
| variant                  | 输入框形态                                                        | `'outlined' \| 'filled' \| 'borderless' \| 'underlined'`   | `'outlined'`              |
| classNames               | 为指定区域添加类名                                                | `{ root?, input?, popup? }`                                | —                         |
| styles                   | 设置指定区域的内联样式                                            | `{ root?, input?, popup? }`                                | —                         |
| ui                       | 为指定区域添加类名，可用区域为 `root`、`input`、`popup`、`option` | `Partial<Record<区域名, string>>`                          | —                         |
| unstyled                 | 是否移除默认外观                                                  | `boolean`                                                  | `false`                   |

### Events

| 事件名            | 说明                                           | 回调参数                                                |
| ----------------- | ---------------------------------------------- | ------------------------------------------------------- |
| update:modelValue | 输入或选中时                                   | `(value: string \| number)`                             |
| change            | 同 update:modelValue                           | `(value: string \| number)`                             |
| search            | 输入、选择或清除后触发；输入法组合结束后才触发 | `(keyword: string)`                                     |
| select            | 选中候选项时                                   | `(value: string \| number, option: AutoCompleteOption)` |
| open-change       | 浮层打开 / 关闭时                              | `(open: boolean)`                                       |
| focus             | 输入框聚焦                                     | `(e: FocusEvent)`                                       |
| blur              | 输入框失焦                                     | `(e: FocusEvent)`                                       |

### Slots

| 插槽名    | 说明                                                                         | 作用域参数                                                                                                              |
| --------- | ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| option    | 自定义单项渲染                                                               | `{ option: AutoCompleteOption, index: number }`                                                                         |
| trigger   | 自定义输入框（如 textarea）；需透传只读与 composition 事件以保持完整输入行为 | `{ value, onInput, onFocus, onBlur, onKeydown, onCompositionstart, onCompositionend, placeholder, disabled, readonly }` |
| clearIcon | 自定义清除图标                                                               | —                                                                                                                       |
