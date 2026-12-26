# Modal 对话框

模态对话框。需要确认操作或集中处理一段交互时使用。

## 基本使用

`v-model:visible` 控制开合。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const open = ref(false)
</script>

<template>
  <c-button type="primary" @click="open = true">打开 Modal</c-button>
  <c-modal v-model:visible="open" :ui="{ body: 'detail-body' }" title="基本对话框">
    <p>这是一个对话框的内容。</p>
    <p>支持任意 vue 内容。</p>
  </c-modal>
</template>
```

:::

## 自定义按钮文字和类型

`ok-text` / `cancel-text` 替换文案，`ok-type="danger"` 把确认按钮渲染为危险色。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const open = ref(false)
</script>

<template>
  <c-button @click="open = true">删除...</c-button>
  <c-modal v-model:visible="open" title="确认删除" ok-text="删除" cancel-text="再想想" ok-type="danger">
    删除后无法恢复，确认要删除吗？
  </c-modal>
</template>
```

:::

## 异步关闭

通过 `confirm-loading` 控制确认按钮的加载状态，常用于点击确认后请求服务端，请求完成再关闭。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const loading = ref(false)

function handleOk() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    open.value = false
  }, 1500)
}
</script>

<template>
  <c-button type="primary" @click="open = true">打开</c-button>
  <c-modal v-model:visible="open" title="异步提交" :confirm-loading="loading" @ok="handleOk">
    点击「确定」后会模拟 1.5s 的请求再关闭弹窗。
  </c-modal>
</template>
```

:::

## 居中显示

`centered` 让 Modal 在视口垂直居中（默认距顶部 100px）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const open = ref(false)
</script>

<template>
  <c-button @click="open = true">居中打开</c-button>
  <c-modal v-model:visible="open" centered title="垂直居中"> 我在视口中央。 </c-modal>
</template>
```

:::

## 自定义宽度

`width` 接受数字（px）或字符串（如 `'80%'`）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const v1 = ref(false)
const v2 = ref(false)
</script>

<template>
  <c-space wrap>
    <c-button @click="v1 = true">小弹窗</c-button>
    <c-button @click="v2 = true">大弹窗</c-button>
    <c-modal v-model:visible="v1" :width="360" title="360px"> 紧凑型。 </c-modal>
    <c-modal v-model:visible="v2" width="80%" title="80% 宽"> 适合表格、表单类内容。 </c-modal>
  </c-space>
</template>
```

:::

## 自定义页脚

`:footer="null"` 隐藏整个页脚；或用 `footer` 插槽完全自定义按钮区。slot 参数 `{ ok, cancel }` 是默认的关闭函数。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const open = ref(false)
</script>

<template>
  <c-button @click="open = true">自定义 footer</c-button>
  <c-modal v-model:visible="open" title="提示">
    <p>此 Modal 自定义了 footer 区域，提供三个动作。</p>
    <template #footer="{ cancel }">
      <c-button @click="cancel">关闭</c-button>
      <c-button type="primary" @click="cancel">保存草稿</c-button>
      <c-button type="primary" @click="cancel">提交</c-button>
    </template>
  </c-modal>
</template>
```

:::

## 命令式 Modal.confirm

`Modal.confirm({...})` / `.info` / `.success` / `.error` / `.warning` 命令式弹窗，**纯函数调用**，不需要在模板中预写组件。返回 `{ destroy, update }` 句柄。

:::demo

```vue
<script setup lang="ts">
import { Modal } from '@vaebe/ccui'

function ask() {
  Modal.confirm({
    title: '确认删除',
    content: '此操作不可恢复，确认继续？',
    okText: '删除',
    okType: 'danger',
    onOk: () => fetch('/api/delete'),
    onCancel: () => console.log('canceled'),
  })
}

function showInfo() {
  Modal.info({ title: '系统提示', content: '已生成新报表，请到列表查看。' })
}

function showSuccess() {
  Modal.success({ title: '部署成功', content: '版本 v2.0.0 已上线。' })
}

function showError() {
  Modal.error({ title: '请求失败', content: '网络异常，请稍后重试。' })
}

function showWarning() {
  Modal.warning({ title: '警告', content: '磁盘空间不足 10%。' })
}
</script>

<template>
  <c-flex wrap align="center" :gap="8">
    <c-button type="danger" @click="ask">弹 confirm</c-button>
    <c-button @click="showInfo">info</c-button>
    <c-button type="primary" @click="showSuccess">success</c-button>
    <c-button @click="showError">error</c-button>
    <c-button @click="showWarning">warning</c-button>
  </c-flex>
</template>
```

:::

### onOk 返回 Promise（loading 串行）

`onOk` 返回 Promise 时，OK 按钮自动进入 loading 状态直到 resolve；reject 时**不关闭** modal（错误传给调用方）。

:::demo

```vue
<script setup lang="ts">
import { Modal } from '@vaebe/ccui'

function asyncConfirm() {
  Modal.confirm({
    title: '提交订单',
    content: '请稍候 1.5 秒...',
    onOk: () => new Promise((resolve) => setTimeout(resolve, 1500)),
  })
}
</script>

<template>
  <c-button type="primary" @click="asyncConfirm">异步 confirm</c-button>
</template>
```

:::

### update / destroy 句柄

返回的 handle 可动态更新 title / content，或强制销毁。

:::demo

```vue
<script setup lang="ts">
import { Modal } from '@vaebe/ccui'

function progressDemo() {
  let i = 1
  const handle = Modal.info({ title: '进度', content: `当前 ${i} / 3` })
  const timer = setInterval(() => {
    i += 1
    if (i > 3) {
      clearInterval(timer)
      handle.destroy()
      return
    }
    handle.update({ content: `当前 ${i} / 3` })
  }, 1000)
}
</script>

<template>
  <c-button @click="progressDemo">进度条 demo</c-button>
</template>
```

:::

### Modal.destroyAll

```ts
Modal.destroyAll() // 关闭所有当前活跃命令式 modal（不影响 <c-modal> 模板实例）
```

## 在组件内使用 useModal

`useModal()` 返回 `{ modal, holder }` **对象**（**不是** React `[modal, contextHolder]` 元组）。命令式调用会继承调用组件的 provide / ConfigProvider / 主题 / locale 链——**与全局 `Modal.confirm` 的最大差异**：全局版走独立 `createApp`，拿不到调用方 app 的 inject。

::: tip 何时用模块级 vs Hook 版？

- **`Modal.confirm({...})`**：脚手架 / utils / 命令式弹一条，简单直接，但**拿不到调用方 app 的 inject**。
- **`useModal()`**：当 confirm 弹窗需要继承父链 inject（自定义 ConfigProvider、主题、locale、formContext）时用。**必须**在模板中挂 `<component :is="holder" />` 保持 API 一致；hook 在 setup 阶段捕获 instance 并在 `modal.confirm()` 调用时**懒读** `inst.provides` 拿到最终 provides 链。

:::

:::demo

```vue
<script setup lang="ts">
import { useModal } from '@vaebe/ccui'

const { modal, holder } = useModal()

function ask() {
  modal.confirm({
    title: '继承上下文',
    content: '我能读到父组件 provide 的 theme / locale / ConfigProvider',
    onOk: () => Promise.resolve(),
  })
}
</script>

<template>
  <component :is="holder" />
  <c-button type="primary" @click="ask">弹出（继承上下文）</c-button>
</template>
```

:::

## API

### Props

| 属性名                 | 说明                                                                                                  | 类型                                                                                 | 默认值      |
| ---------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ----------- |
| visible                | 是否可见（支持 `v-model:visible`）                                                                    | `boolean`                                                                            | `false`     |
| title                  | 标题（也可用 `title` slot 自定义）                                                                    | `string`                                                                             | `''`        |
| width                  | 宽度，数字为 px                                                                                       | `number \| string`                                                                   | `520`       |
| closable               | 关闭按钮配置；对象形支持自定义图标 / 禁用 / aria-label                                                | `boolean \| { closeIcon?: VNode \| string; disabled?: boolean; ariaLabel?: string }` | `true`      |
| maskClosable           | 点击蒙层是否关闭                                                                                      | `boolean`                                                                            | `true`      |
| closeOnEsc             | 按 Esc 是否关闭                                                                                       | `boolean`                                                                            | `true`      |
| centered               | 是否垂直居中显示                                                                                      | `boolean`                                                                            | `false`     |
| mask                   | 是否显示蒙层                                                                                          | `boolean`                                                                            | `true`      |
| okText                 | 确认按钮文案                                                                                          | `string`                                                                             | `'确 定'`   |
| cancelText             | 取消按钮文案                                                                                          | `string`                                                                             | `'取 消'`   |
| okType                 | 确认按钮类型                                                                                          | `'primary' \| 'danger' \| 'default'`                                                 | `'primary'` |
| confirmLoading         | 确认按钮加载态                                                                                        | `boolean`                                                                            | `false`     |
| footer                 | 底部按钮区：`null` 隐藏；`string` / VNode 直接渲染                                                    | `string \| VNode \| null \| undefined`                                               | —           |
| destroyOnClose         | 关闭时销毁内部内容（与 `keepAlive` 互斥）                                                             | `boolean`                                                                            | `false`     |
| keepAlive              | 即使未打开也保留 DOM（与 `destroyOnClose` 互斥）                                                      | `boolean`                                                                            | `false`     |
| wrapClassName          | 自定义根节点 class                                                                                    | `string`                                                                             | —           |
| transitionName         | 自定义 Transition 名（空走内置 `-zoom`）                                                              | `string`                                                                             | —           |
| maskTransitionName     | mask 自定义 Transition 名（空走内置 `-mask-fade`）                                                    | `string`                                                                             | —           |
| focusTriggerAfterClose | 关闭后聚焦回打开前的触发元素                                                                          | `boolean`                                                                            | `true`      |
| appendToBody           | 是否把浮层 Teleport 到 `document.body`                                                                | `boolean`                                                                            | `true`      |
| zIndex                 | z-index                                                                                               | `number`                                                                             | `1000`      |
| ui                     | 为指定区域添加类名，可用区域为 `root`、`mask`、`wrap`、`header`、`body`、`footer`、`close`、`content` | `Partial<Record<区域名, string>>`                                                    | —           |
| unstyled               | 是否移除默认外观                                                                                      | `boolean`                                                                            | `false`     |
| classNames             | 为指定区域添加类名，可用区域为 `root`、`mask`、`wrap`、`header`、`body`、`footer`                     | `Partial<Record<区域名, string>>`                                                    | —           |
| styles                 | 设置与 `classNames` 相同区域的内联样式                                                                | `Partial<Record<区域名, CSSProperties>>`                                             | —           |

### Events

| 事件名            | 说明                                        | 回调参数             |
| ----------------- | ------------------------------------------- | -------------------- |
| update:visible    | 显示状态变化（v-model:visible）             | `(visible: boolean)` |
| after-open-change | 可见状态变化时触发，包含初始值              | `(open: boolean)`    |
| ok                | 点击确认按钮                                | `()`                 |
| cancel            | 点击取消按钮                                | `()`                 |
| close             | 点击取消、关闭、可关闭的遮罩或按 Esc 时触发 | `()`                 |
| open              | 开始展开                                    | `()`                 |
| opened            | 展开动画完成                                | `()`                 |
| closed            | 收起动画完成                                | `()`                 |

### Slots

| 插槽名     | 说明                                              | 作用域参数       |
| ---------- | ------------------------------------------------- | ---------------- |
| default    | 弹窗内容                                          | —                |
| title      | 自定义标题区                                      | —                |
| footer     | 自定义底部按钮（优先级高于 `footer` prop）        | `{ ok, cancel }` |
| close-icon | 自定义关闭图标（优先级高于 `closable.closeIcon`） | —                |

### Types

#### UseModalReturn

| 字段   | 说明                                                             | 类型        |
| ------ | ---------------------------------------------------------------- | ----------- |
| modal  | 命令式 API：`confirm` / `info` / `success` / `error` / `warning` | `ModalApi`  |
| holder | 必须挂到模板：`<component :is="holder" />`                       | `Component` |

#### ModalFuncOptions

| 字段          | 说明                                                             | 类型                                 | 默认值       |
| ------------- | ---------------------------------------------------------------- | ------------------------------------ | ------------ |
| title         | 标题                                                             | `string \| VNode`                    | —            |
| content       | 正文                                                             | `string \| VNode`                    | —            |
| type          | `confirm` / `info` / `success` / `error` / `warning`             | `ModalFuncType`                      | `'confirm'`  |
| icon          | 自定义图标（不传则按 type 渲染默认图标；传空字符串隐藏图标）     | `string \| VNode`                    | —            |
| width         | 弹窗宽度（命令式默认 416 比常规 Modal 的 520 更窄）              | `number \| string`                   | `416`        |
| centered      | 垂直居中                                                         | `boolean`                            | `false`      |
| mask          | 遮罩                                                             | `boolean`                            | `true`       |
| maskClosable  | 点击遮罩关闭（confirm 系列默认 false）                           | `boolean`                            | `false`      |
| closeOnEsc    | Esc 关闭                                                         | `boolean`                            | `true`       |
| closable      | 显示右上角关闭按钮                                               | `boolean`                            | `false`      |
| okText        | OK 按钮文字                                                      | `string`                             | `'确 定'`    |
| cancelText    | Cancel 按钮文字（仅 type='confirm' 渲染）                        | `string`                             | `'取 消'`    |
| okType        | OK 按钮类型                                                      | `'primary' \| 'danger' \| 'default'` | 按 type 推导 |
| onOk          | OK 回调；返回 Promise 时按钮 loading 直到 resolve；reject 不关闭 | `() => void \| Promise<unknown>`     | —            |
| onCancel      | Cancel 回调                                                      | `() => void \| Promise<unknown>`     | —            |
| afterClose    | 弹窗完全关闭并卸载 DOM 后触发（含离场动画完成）                  | `() => void`                         | —            |
| zIndex        | 透传 Modal `zIndex`                                              | `number`                             | —            |
| wrapClassName | 透传 Modal `wrapClassName`                                       | `string`                             | —            |

#### ModalFuncReturn

| 字段    | 说明                         | 类型                                                                       |
| ------- | ---------------------------- | -------------------------------------------------------------------------- |
| destroy | 强制关闭并卸载               | `() => void`                                                               |
| update  | 更新部分选项（合并，不替换） | `(updater: Partial<ModalFuncOptions> \| ((prev) => Partial<...>)) => void` |
