# ColorPicker 颜色选择器

选择颜色和透明度，支持以 HEX、RGB 或 HSB 格式显示颜色。

## 基本使用

`v-model` 绑定 hex 字符串。alpha < 1 时输出 8 位 hex（如 `#95462880`），否则输出 6 位。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const color = ref('#954628')
</script>

<template>
  <c-space align="center" wrap :size="12">
    <c-color-picker v-model="color" show-text />
    <span>当前：{{ color }}</span>
  </c-space>
</template>
```

:::

## 显示格式

`format` 切换 swatch 旁的文本显示格式（不影响 `v-model` 输出，输出始终是 hex）。

:::demo

```vue
<template>
  <c-space align="center" wrap>
    <c-color-picker show-text format="hex" />
    <c-color-picker show-text format="rgb" />
    <c-color-picker show-text format="hsb" />
  </c-space>
</template>
```

:::

## 关闭透明度

`disabled-alpha` 关掉透明度滑块，强制 alpha=1，输出始终是 6 位 hex。

:::demo

```vue
<template>
  <c-color-picker default-value="#36ad6a" show-text disabled-alpha />
</template>
```

:::

## 预设色板

`presets` 在面板上方显示预设色，点击直接套用。最简单形态是 hex 字符串列表。

:::demo

```vue
<script setup lang="ts">
const presets = ['#954628', '#36ad6a', '#f7b500', '#ff4d4f', '#722ed1', '#13c2c2', '#000000', '#ffffff']
</script>

<template>
  <c-color-picker :presets="presets" show-text />
</template>
```

:::

## 分组预设与标签

`presets` 也接受 `{ label?, colors }[]` 分组形态。`colors` 内每一项可以是 hex 字符串，也可以是 `{ color, label? }` 对象（`label` 会写入按钮的 `aria-label` / `title`，便于无障碍）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const color = ref('#954628')

const presets = [
  {
    label: '品牌色板',
    colors: [
      { color: '#954628', label: '陶土色' },
      { color: '#36ad6a', label: '辅助绿' },
      { color: '#f7b500', label: '强调黄' },
    ],
  },
  {
    label: '中性灰阶',
    colors: ['#000000', '#595959', '#bfbfbf', '#f0f0f0', '#ffffff'],
  },
]
</script>

<template>
  <c-color-picker v-model="color" :presets="presets" show-text />
</template>
```

:::

## 自定义面板

`panel` slot 完全接管面板内容，scope 提供 `{ color, components }`，其中 `components.picker` / `components.presets` / `components.footer` 是渲染函数 —— 可以按需调用、重新排版、外面套自己的说明区。下例把预设放到拾色器右侧，并在底部追加一段提示。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const color = ref('#954628')
const presets = [{ label: '主题色快选', colors: ['#954628', '#36ad6a', '#f7b500', '#ff4d4f', '#722ed1', '#13c2c2'] }]
</script>

<template>
  <c-color-picker v-model="color" :presets="presets" show-text>
    <template #panel="{ color: hex, components }">
      <div style="display: flex; gap: 12px; align-items: flex-start">
        <div style="flex: 1; min-width: 220px">
          <component :is="components.picker" />
        </div>
        <div style="width: 140px">
          <component :is="components.presets" />
        </div>
      </div>
      <div
        style="margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--ccui-color-border-secondary); color: var(--ccui-color-text-secondary); font-size: 12px"
      >
        当前选中：{{ hex }} —— 上线前请走品牌色规范评审
      </div>
    </template>
  </c-color-picker>
</template>
```

:::

## 不同尺寸

使用 `size` 调整组件尺寸。

:::demo

```vue
<template>
  <c-space align="center" wrap>
    <c-color-picker size="xs" show-text />
    <c-color-picker size="sm" show-text />
    <c-color-picker show-text />
    <c-color-picker size="lg" show-text />
    <c-color-picker size="xl" show-text />
  </c-space>
</template>
```

:::

## 禁用状态

设置 `disabled` 后，用户无法操作该控件。

:::demo

```vue
<template>
  <c-color-picker disabled show-text />
</template>
```

:::

## 表单联动

放进 `c-form-item` 内时，`status` 会自动跟随 `FormItem` 的校验状态。

:::demo

```vue
<script setup lang="ts">
import { reactive, ref } from 'vue'

const form = reactive({ brand: '' })
const formRef = ref<{ validate: () => Promise<boolean> } | null>(null)
const rules = { brand: [{ required: true, message: '请选择品牌色', trigger: 'change' }] }
</script>

<template>
  <c-form ref="formRef" :model="form" :rules="rules" :label-col="{ span: 4 }" :wrapper-col="{ span: 20 }">
    <c-form-item name="brand" label="品牌色" prop="brand">
      <c-color-picker v-model="form.brand" show-text />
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
<template>
  <c-color-picker show-text popup-append-to-body />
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
  <c-color-picker v-model="value" :variant="variant" />
</template>

<script setup lang="ts">
import { ref } from 'vue'
const variant = ref('outlined')
const value = ref('#954628')
</script>
```

:::

## API

### Props

| 属性名            | 说明                                                                        | 类型                                                       | 默认值                   |
| ----------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------ |
| modelValue        | 当前颜色（hex 字符串），支持 `v-model`                                      | `string \| null`                                           | —                        |
| defaultValue      | 非受控初始 hex 值                                                           | `string`                                                   | `#954628`                |
| format            | swatch 文本显示格式（不影响 v-model 输出）                                  | `'hex' \| 'rgb' \| 'hsb'`                                  | `'hex'`                  |
| disabled          | 是否禁用                                                                    | `boolean`                                                  | `false`                  |
| size              | trigger 尺寸                                                                | `xs / sm / md / lg / xl`                                   | `'default'`              |
| status            | 校验状态；置于 `FormItem` 时自动继承                                        | `'' \| 'error' \| 'warning' \| 'success' \| 'validating'`  | `''`                     |
| showText          | 是否在 swatch 旁显示色值文本                                                | `boolean`                                                  | `false`                  |
| disabledAlpha     | 关闭 alpha 滑块，强制 alpha=1，输出 6 位 hex                                | `boolean`                                                  | `false`                  |
| presets           | 预设色板。可传扁平 hex 列表、单色对象列表，或 `{ label?, colors }` 分组列表 | `Array<string \| { color, label? } \| { label?, colors }>` | `[]`                     |
| placement         | 浮层方位                                                                    | `'bottomLeft' \| 'bottomRight' \| 'topLeft' \| 'topRight'` | `'bottomLeft'`           |
| popupClassName    | 浮层根元素自定义 class                                                      | `string`                                                   | —                        |
| popupAppendToBody | 是否把浮层 Teleport 到 `document.body`                                      | `boolean`                                                  | `false`                  |
| getPopupContainer | 自定义浮层挂载点，优先级高于 `popupAppendToBody`                            | `(trigger: HTMLElement \| null) => HTMLElement \| null`    | —                        |
| transitionName    | 浮层过渡名                                                                  | `string`                                                   | `ccui-color-picker-fade` |
| allowClear        | 是否允许清空（点击清除按钮后返回 `null`）                                   | `boolean`                                                  | `false`                  |
| clearIcon         | 自定义清除图标，也可使用 `clearIcon` 插槽                                   | `string \| VNode`                                          | —                        |
| variant           | 触发器形态                                                                  | `'outlined' \| 'filled' \| 'borderless' \| 'underlined'`   | `'outlined'`             |
| classNames        | 为指定区域添加类名                                                          | `{ root?, trigger?, popup? }`                              | —                        |
| styles            | 设置指定区域的内联样式                                                      | `{ root?, trigger?, popup? }`                              | —                        |
| ui                | 为指定区域添加类名，可用区域为 `root`、`trigger`、`popup`                   | `Partial<Record<区域名, string>>`                          | —                        |
| unstyled          | 是否移除默认外观                                                            | `boolean`                                                  | `false`                  |

### Events

| 事件名            | 说明                                            | 回调参数                                                              |
| ----------------- | ----------------------------------------------- | --------------------------------------------------------------------- |
| update:modelValue | 颜色变化或清空时（hex 字符串，alpha<1 时 8 位） | `(hex: string \| null)`                                               |
| change            | 颜色变化或清空时（同 update:modelValue）        | `(hex: string \| null, info: { rgb: RGB \| null; hsv: HSV \| null })` |
| open-change       | 浮层打开 / 关闭时                               | `(open: boolean)`                                                     |

### Slots

| 插槽名    | 说明                                                                                             | 作用域参数                                                                                                          |
| --------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| trigger   | 自定义触发器，替代默认 swatch 按钮                                                               | `{ color: string, open: boolean, disabled: boolean }`                                                               |
| panel     | 自定义面板内容；`components.*` 为面板各子片段的渲染函数，可按需调用、重新排版                    | `{ color: string, components: { picker: () => VNode, presets: () => VNode \| null, footer: () => VNode \| null } }` |
| footer    | 面板底部追加区。默认面板：放在 picker 之后渲染；`panel` slot 内：通过 `components.footer()` 调用 | `{ color: string }`                                                                                                 |
| clearIcon | 自定义清除图标                                                                                   | —                                                                                                                   |
