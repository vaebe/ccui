# CcButton 按钮

常用的操作按钮。

## 何时使用

按钮用于开始一个即时操作。

## 基本使用

:::demo

```vue
<script>
import { defineComponent } from 'vue'

export default defineComponent({
  setup() {
    return {}
  },
})
</script>

<template>
  <div>
    <cc-button>默认按钮</cc-button>
    <cc-button type="primary"> 主要按钮 </cc-button>
    <cc-button type="success"> 成功按钮 </cc-button>
    <cc-button type="warning"> 警告按钮 </cc-button>
    <cc-button type="danger"> 危险按钮 </cc-button>
    <cc-button type="info"> 信息按钮 </cc-button>
    <cc-button type="text"> 文字按钮 </cc-button>
  </div>
</template>

<style scoped>
.ccui-button {
  margin-right: 10px;
  margin-bottom: 10px;
}
</style>
```

:::

## 不同尺寸

默认使用 md。small、default、large 仍可用，分别对应 sm、md、lg。

:::demo

```vue
<template>
  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
    <cc-button v-for="size in ['xs', 'sm', 'md', 'lg', 'xl']" :key="size" :size="size">{{ size }}</cc-button>
  </div>
</template>
```

:::

## 定制按钮

`class` 和 `ui.root` 都添加到根元素。`ui` 还接受 `icon`、`content`、`loadingIcon`，值为类名。使用 `#icon` 或 `#loadingIcon` 可以替换图形。纯图标按钮要设置 `aria-label`。

默认按钮支持 `--ccui-button-bg`、`--ccui-button-color`、`--ccui-button-border`、`--ccui-button-radius`、`--ccui-button-height`、`--ccui-button-gap` 和 `--ccui-button-icon-size`。开启 `unstyled` 后，布局和键盘焦点仍保留。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Search } from '@vaebe/ccui-icons'
const count = ref(0)
</script>

<template>
  <cc-button type="primary" style="--ccui-button-radius: 12px" @click="count++">默认外观</cc-button>
  <cc-button unstyled class="custom-action" :ui="{ content: 'action-caption' }" @click="count++">
    <template #icon><Search /></template>
    搜索记录
  </cc-button>
  已触发 {{ count }} 次
</template>

<style scoped>
.custom-action {
  margin-inline: 12px;
  gap: 4px;
  color: var(--ccui-info);
}
.action-caption {
  text-decoration: underline;
}
</style>
```

:::

## 禁用状态

:::demo

```vue
<script>
import { defineComponent } from 'vue'

export default defineComponent({
  setup() {
    return {}
  },
})
</script>

<template>
  <div>
    <cc-button disabled> 默认按钮 </cc-button>
    <cc-button type="primary" disabled> 主要按钮 </cc-button>
    <cc-button type="success" disabled> 成功按钮 </cc-button>
    <cc-button type="warning" disabled> 警告按钮 </cc-button>
    <cc-button type="danger" disabled> 危险按钮 </cc-button>
    <cc-button type="info" disabled> 信息按钮 </cc-button>
    <cc-button type="text" disabled> 文字按钮 </cc-button>
  </div>
</template>

<style scoped>
.ccui-button {
  margin-right: 10px;
  margin-bottom: 10px;
}
</style>
```

:::

## 圆角按钮

:::demo

```vue
<script>
import { defineComponent } from 'vue'

export default defineComponent({
  setup() {
    return {}
  },
})
</script>

<template>
  <div>
    <cc-button type="primary" round> 圆角按钮 </cc-button>
    <cc-button type="success" round> 圆角按钮 </cc-button>
    <cc-button type="warning" size="small" round> 小型圆角 </cc-button>
  </div>
</template>

<style scoped>
.ccui-button {
  margin-right: 10px;
}
</style>
```

:::

## 圆形按钮

:::demo

```vue
<script setup lang="ts">
import { ArrowUp, Check, Copy } from '@vaebe/ccui-icons'
</script>

<template>
  <div>
    <cc-button type="primary" circle> A </cc-button>
    <cc-button type="success" circle> B </cc-button>
    <cc-button type="warning" circle> C </cc-button>
  </div>

  <div style="margin-top: 10px;">
    <cc-button type="primary" size="large" circle> D </cc-button>
    <cc-button type="primary" circle> E </cc-button>
    <cc-button type="primary" size="small" circle> F </cc-button>
  </div>

  <div style="margin-top: 10px;">
    <cc-button type="primary" circle aria-label="发送">
      <template #icon>
        <ArrowUp />
      </template>
    </cc-button>

    <cc-button type="success" circle aria-label="确认">
      <template #icon>
        <Check />
      </template>
    </cc-button>

    <cc-button type="warning" size="small" circle aria-label="复制">
      <template #icon>
        <Copy />
      </template>
    </cc-button>
  </div>
</template>

<style scoped>
.ccui-button {
  margin-right: 10px;
}
</style>
```

:::

## 朴素按钮

:::demo

```vue
<script>
import { defineComponent } from 'vue'

export default defineComponent({
  setup() {
    return {}
  },
})
</script>

<template>
  <div>
    <cc-button type="primary" plain> 朴素按钮 </cc-button>
    <cc-button type="success" plain> 朴素按钮 </cc-button>
    <cc-button type="warning" plain> 朴素按钮 </cc-button>
    <cc-button type="danger" plain> 朴素按钮 </cc-button>
    <cc-button type="info" plain> 朴素按钮 </cc-button>
  </div>
</template>

<style scoped>
.ccui-button {
  margin-right: 10px;
  margin-bottom: 10px;
}
</style>
```

:::

## 加载状态

:::demo

```vue
<script>
import { defineComponent, ref } from 'vue'

export default defineComponent({
  setup() {
    const loading = ref(false)

    const handleClick = () => {
      loading.value = true
      setTimeout(() => {
        loading.value = false
      }, 2000)
    }

    return {
      loading,
      handleClick,
    }
  },
})
</script>

<template>
  <div>
    <cc-button type="primary" loading> 加载中 </cc-button>
    <cc-button type="success" loading> 提交中 </cc-button>
    <cc-button type="primary" :loading="loading" @click="handleClick"> 点击加载 </cc-button>
  </div>
</template>

<style scoped>
.ccui-button {
  margin-right: 10px;
}
</style>
```

:::

## 图标按钮

纯图标按钮没有可见文字时，请通过 `aria-label` 提供明确操作名称，例如 `<cc-button icon="mdi:magnify" aria-label="搜索" />`。

:::demo

```vue
<script setup lang="ts">
import { Search } from '@vaebe/ccui-icons'
</script>

<template>
  <div>
    <cc-button type="primary" icon="mdi:magnify"> 搜索 </cc-button>
    <cc-button type="success" icon="mdi:pencil"> 编辑 </cc-button>
    <cc-button type="warning" icon="mdi:delete"> 删除 </cc-button>
    <cc-button type="danger" icon="mdi:plus"> 添加 </cc-button>
  </div>

  <div style="margin-top: 10px;">
    <cc-button type="primary">
      <template #icon>
        <Search />
      </template>
      带图标的按钮
    </cc-button>
  </div>
</template>

<style scoped>
.ccui-button {
  margin-right: 10px;
  margin-bottom: 10px;
}
</style>
```

:::

## 自定义颜色 color

`color` 接受任意 CSS color 字符串。实心 type（`primary`/`success`/`warning`/`danger`/`info`）注入 `background-color + border-color`；描边 type（`''`/`default`/`dashed`）注入 `color + border-color`；`text`/`link` 仅注入 `color`。hover/active 联动由使用方用 CSS class 自兜底。

:::demo

```vue
<template>
  <div style="display: flex; flex-wrap: wrap; gap: 10px">
    <cc-button type="primary" color="#722ed1">实心紫</cc-button>
    <cc-button type="success" color="#13c2c2">青色 success</cc-button>
    <cc-button color="#fa541c">描边橙</cc-button>
    <cc-button type="dashed" color="#eb2f96">描边粉</cc-button>
    <cc-button type="text" color="#1677ff">文字蓝</cc-button>
    <cc-button type="link" color="#52c41a">链接绿</cc-button>
  </div>
</template>
```

:::

## CcButton参数

| 参数            | 类型                                                  | 默认   | 说明                                                                                                                    |
| --------------- | ----------------------------------------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------- |
| size            | [ButtonSizeType](#buttonsizetype)                     | --     | 尺寸                                                                                                                    |
| type            | [ButtonType](#buttontype)                             | --     | 类型：`'primary' \| 'default' \| 'dashed' \| 'link' \| 'text'`，加语义色 `'success' \| 'warning' \| 'danger' \| 'info'` |
| plain           | boolean                                               | false  | 朴素按钮：背景透明，文字与边框跟主色                                                                                    |
| round           | boolean                                               | false  | 圆角按钮                                                                                                                |
| circle          | boolean                                               | false  | 圆形按钮（常用于纯图标场景）                                                                                            |
| native-type     | [ButtonNativeType](#buttonnativetype)                 | button | 原生 `<button>` 的 type 属性                                                                                            |
| danger          | boolean                                               | false  | 危险按钮（与 `type` 任意值叠加，渲染 `--dangerous` 类）                                                                 |
| ghost           | boolean                                               | false  | 幽灵按钮（透明背景 + 描边色）                                                                                           |
| block           | boolean                                               | false  | 撑满父宽度                                                                                                              |
| autoInsertSpace | boolean                                               | true   | 两个 CJK 字符之间自动插入空格                                                                                           |
| href            | string                                                | --     | 设置后用原生 `<a>` 渲染并保留链接键盘语义                                                                               |
| target          | string                                                | --     | 配合 `href` 透传 `target`                                                                                               |
| icon            | string                                                | --     | 图标名称；含 `:` 时按 Iconify 名称解析，否则作为 CSS 类名（也可用 `icon` slot）                                         |
| iconPosition    | 'start' \| 'end'                                      | start  | 图标位置                                                                                                                |
| disabled        | boolean                                               | false  | 是否为禁用状态                                                                                                          |
| autofocus       | boolean                                               | false  | 原生 autofocus 属性                                                                                                     |
| loading         | boolean \| { delay?: number; icon?: VNode \| string } | false  | 加载状态；对象形 `delay` 仅推迟图标显示，点击与表单提交会立即禁用；支持自定义 `icon`                                    |
| color           | string                                                | --     | 自定义按钮颜色（任意 CSS color 字符串）；实心型 type 注入 bg + border；描边型注入 color + border；text/link 仅 color    |

## CcButtonGroup 参数

组支持 `class`、`ui.root` 和 `--ccui-button-group-gap`。设置 `unstyled` 可同时关闭组内普通和 3D 按钮的默认外观。

`CcButtonGroup`（`<cc-button-group>`）：按钮组，向子按钮注入 `size` / `disabled`，并让相邻边框对齐。需要向辅助技术说明用途时，可直接传入 `aria-label`。

| 参数     | 类型                              | 默认    | 说明                                       |
| -------- | --------------------------------- | ------- | ------------------------------------------ |
| size     | [ButtonSizeType](#buttonsizetype) | default | 注入给所有子按钮（子按钮显式 prop 仍优先） |
| disabled | boolean                           | false   | 注入给所有子按钮                           |

## CcButton类型定义

### ButtonType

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

### ButtonSizeType

```ts
export type ButtonSizeType = '' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'large' | 'default' | 'small'
```

### ButtonNativeType

```ts
export type ButtonNativeType = 'button' | 'submit' | 'reset'
```

## CcButton插槽

| 插槽名  | 说明           |
| ------- | -------------- |
| default | 按钮内容       |
| icon    | 自定义图标组件 |

## CcButton事件

| 事件名 | 回调参数              | 说明                                             |
| ------ | --------------------- | ------------------------------------------------ |
| click  | `(event: MouseEvent)` | 点击时触发；禁用或加载状态下不会触发组件点击事件 |
