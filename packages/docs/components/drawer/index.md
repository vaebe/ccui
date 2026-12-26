# Drawer 抽屉

从页面边缘滑出面板，用于查看详情或编辑表单。

## 基本使用

通过 `v-model:visible` 控制开合；默认从右侧滑入。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <c-button type="primary" @click="open = true">打开抽屉</c-button>
  <c-drawer v-model:visible="open" :ui="{ body: 'detail-body' }" title="详情">
    <p>抽屉里可以放任意复杂内容：表单、表格、富文本……</p>
  </c-drawer>
</template>
```

:::

## 四个方向

`placement` 可选 `right` / `left` / `top` / `bottom`。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const top = ref(false)
const bottom = ref(false)
const left = ref(false)
const right = ref(false)
</script>

<template>
  <c-flex wrap align="center" :gap="8">
    <c-button @click="top = true">上</c-button>
    <c-button @click="bottom = true">下</c-button>
    <c-button @click="left = true">左</c-button>
    <c-button @click="right = true">右</c-button>
  </c-flex>
  <c-drawer v-model:visible="top" placement="top" title="顶部">从上方滑入</c-drawer>
  <c-drawer v-model:visible="bottom" placement="bottom" title="底部">从下方滑入</c-drawer>
  <c-drawer v-model:visible="left" placement="left" title="左侧">从左侧滑入</c-drawer>
  <c-drawer v-model:visible="right" placement="right" title="右侧">从右侧滑入</c-drawer>
</template>
```

:::

## 自定义尺寸

`size` 接受数字（px）或字符串（带单位）。横向 placement 控制 width，纵向控制 height。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const small = ref(false)
const big = ref(false)
const half = ref(false)
</script>

<template>
  <c-flex wrap align="center" :gap="8">
    <c-button @click="small = true">小 (260)</c-button>
    <c-button @click="big = true">大 (640)</c-button>
    <c-button @click="half = true">百分比 (50%)</c-button>
  </c-flex>
  <c-drawer v-model:visible="small" :size="260" title="小抽屉">size=260</c-drawer>
  <c-drawer v-model:visible="big" :size="640" title="大抽屉">size=640</c-drawer>
  <c-drawer v-model:visible="half" size="50%" title="半屏">size='50%'</c-drawer>
</template>
```

:::

## 自定义底部按钮

带操作的抽屉常需要底部按钮区。用 `#footer` slot 自定义即可。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const result = ref('（未操作）')

function ok() {
  result.value = '已保存'
  open.value = false
}
function cancel() {
  result.value = '已取消'
  open.value = false
}
</script>

<template>
  <c-flex wrap align="center" :gap="12">
    <c-button type="primary" @click="open = true">编辑</c-button>
    <span style="color: var(--ccui-color-text-secondary)">最近操作：{{ result }}</span>
  </c-flex>
  <c-drawer v-model:visible="open" title="编辑信息">
    <p>这里放编辑表单……</p>
    <template #footer>
      <c-button @click="cancel">取消</c-button>
      <c-button type="primary" @click="ok">保存</c-button>
    </template>
  </c-drawer>
</template>
```

:::

## 关闭行为

`mask-closable` 控制点遮罩关；`close-on-esc` 控制 Esc 键关；都设为 `false` 时只能通过关闭按钮或外部代码关闭。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <c-button @click="open = true">打开（不可点蒙层关、Esc 不关）</c-button>
  <c-drawer v-model:visible="open" title="仅通过关闭按钮关闭" :mask-closable="false" :close-on-esc="false">
    <p>这种用法适合"必须显式确认"的流程。</p>
  </c-drawer>
</template>
```

:::

## 销毁内部 DOM

`destroy-on-close` 让抽屉关闭后清空内部内容（重置内嵌组件状态）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const text = ref('')
</script>

<template>
  <c-button type="primary" @click="open = true">打开</c-button>
  <c-drawer v-model:visible="open" title="关后销毁" destroy-on-close>
    <p>关闭后下次重新打开，输入框会被清空：</p>
    <input
      v-model="text"
      placeholder="输点东西然后关掉再打开"
      style="width: 100%; padding: 6px 8px; border: 1px solid var(--ccui-color-border); border-radius: 4px"
    />
  </c-drawer>
</template>
```

:::

## API

### Props

| 属性名                 | 说明                                                                                                | 类型                                                                                 | 默认值    |
| ---------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | --------- |
| visible                | 是否显示（支持 `v-model:visible`）                                                                  | `boolean`                                                                            | `false`   |
| title                  | 标题                                                                                                | `string`                                                                             | `''`      |
| placement              | 弹出方向：`left` / `right` / `top` / `bottom`                                                       | `DrawerPlacement`                                                                    | `'right'` |
| size                   | 横向时为宽，纵向时为高（数字按 px，字符串按原值）                                                   | `number \| string`                                                                   | `378`     |
| closable               | 关闭按钮配置；对象形支持自定义图标 / 禁用 / aria-label                                              | `boolean \| { closeIcon?: VNode \| string; disabled?: boolean; ariaLabel?: string }` | `true`    |
| maskClosable           | 点遮罩是否关闭                                                                                      | `boolean`                                                                            | `true`    |
| closeOnEsc             | Esc 键是否关闭                                                                                      | `boolean`                                                                            | `true`    |
| mask                   | 是否显示遮罩                                                                                        | `boolean`                                                                            | `true`    |
| loading                | 加载状态：渲染 3 行骨架占位 + `aria-busy="true"`，body 区被替换                                     | `boolean`                                                                            | `false`   |
| footer                 | 底部内容（`null` 隐藏；string/VNode 直接渲染；undefined 启用 slot）                                 | `string \| VNode \| null \| undefined`                                               | —         |
| destroyOnClose         | 关闭后销毁内部 DOM                                                                                  | `boolean`                                                                            | `false`   |
| keepAlive              | 即使未打开也保留 DOM（与 `destroyOnClose` 互斥）                                                    | `boolean`                                                                            | `false`   |
| focusTriggerAfterClose | 关闭后聚焦回打开前的触发元素                                                                        | `boolean`                                                                            | `true`    |
| push                   | 嵌套抽屉时让位距离；父抽屉设 `push=false` 表示不让位                                                | `boolean \| { distance?: number }`                                                   | `true`    |
| zIndex                 | 层级                                                                                                | `number`                                                                             | `1000`    |
| appendToBody           | 是否把浮层 Teleport 到 `document.body`                                                              | `boolean`                                                                            | `true`    |
| ui                     | 为指定区域添加类名，可用区域为 `root`、`mask`、`wrap`、`header`、`body`、`footer`、`close`、`extra` | `Partial<Record<区域名, string>>`                                                    | —         |
| unstyled               | 是否移除默认外观                                                                                    | `boolean`                                                                            | `false`   |
| classNames             | 为指定区域添加类名，可用区域为 `root`、`mask`、`wrap`、`header`、`body`、`footer`                   | `Partial<Record<区域名, string>>`                                                    | —         |
| styles                 | 设置与 `classNames` 相同区域的内联样式                                                              | `Partial<Record<区域名, CSSProperties>>`                                             | —         |

### Events

| 事件名            | 说明                            | 回调参数             |
| ----------------- | ------------------------------- | -------------------- |
| update:visible    | 显示状态变化（v-model:visible） | `(visible: boolean)` |
| after-open-change | 可见状态变化时触发，包含初始值  | `(open: boolean)`    |
| open              | 开启动画开始                    | `()`                 |
| opened            | 开启动画结束                    | `()`                 |
| close             | 关闭被触发                      | `()`                 |
| closed            | 关闭动画结束                    | `()`                 |

### Slots

| 插槽名     | 说明                                              | 作用域参数 |
| ---------- | ------------------------------------------------- | ---------- |
| default    | 抽屉主体内容                                      | —          |
| title      | 自定义标题（覆盖 `title` 属性）                   | —          |
| footer     | 自定义底部内容（优先级高于 `footer` prop）        | —          |
| extra      | 标题右侧操作区（与 `title` 同行，inline-flex）    | —          |
| close-icon | 自定义关闭图标（优先级高于 `closable.closeIcon`） | —          |
