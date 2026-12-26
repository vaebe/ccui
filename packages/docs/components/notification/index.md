# Notification 通知

在页面角落展示带标题和描述的通知。默认从右上角弹出，4.5 秒后自动关闭。

## 基本使用

`Notification.success` / `info` / `warning` / `error` 都接受 `{ title, description }` 形式的对象。

:::demo

```vue
<script setup lang="ts">
import { Notification } from '@vaebe/ccui'

function open() {
  Notification.success({
    title: '操作成功',
    description: '您的操作已完成，可以继续下一步。',
  })
}
</script>

<template>
  <c-button type="primary" @click="open">显示通知</c-button>
</template>
```

:::

## 不同类型

不同 `type` 对应不同前置图标和强调色。

:::demo

```vue
<script setup lang="ts">
import { Notification } from '@vaebe/ccui'

const items = [
  { type: 'info', title: '提示', desc: '有一份新报表生成了。' },
  { type: 'success', title: '成功', desc: '部署已完成。' },
  { type: 'warning', title: '警告', desc: '磁盘空间不足 10%。' },
  { type: 'error', title: '失败', desc: '请求超时，请重试。' },
]

function open(item) {
  Notification[item.type]({ title: item.title, description: item.desc })
}
</script>

<template>
  <c-flex wrap align="center" :gap="8">
    <c-button v-for="it in items" :key="it.type" @click="open(it)">
      {{ it.title }}
    </c-button>
  </c-flex>
</template>
```

:::

## 弹出位置

支持 6 个位置：`topRight` / `topLeft` / `top`（顶部居中）/ `bottomRight` / `bottomLeft` / `bottom`（底部居中）。

:::demo

```vue
<script setup lang="ts">
import { Notification } from '@vaebe/ccui'

const placements = ['top', 'topLeft', 'topRight', 'bottom', 'bottomLeft', 'bottomRight']

function open(placement) {
  Notification.info({
    title: placement,
    description: `从 ${placement} 弹入`,
    placement,
  })
}
</script>

<template>
  <c-flex wrap align="center" :gap="8">
    <c-button v-for="p in placements" :key="p" @click="open(p)">{{ p }}</c-button>
  </c-flex>
</template>
```

:::

## 自定义停留时长

`duration` 推荐传**秒**；传 `0` 则不自动关闭，需要用户点击关闭按钮。

::: tip 单位规则

- `duration ≤ 100` 视为「秒」（如 `4.5` → 4.5 秒）
- `duration > 100` 视为「毫秒」（如 `4500`）
- `duration === 0` 永远表示不自动关闭

:::

:::demo

```vue
<script setup lang="ts">
import { Notification } from '@vaebe/ccui'

function shortToast() {
  Notification.success({
    title: '快闪',
    description: '1.5 秒后自动消失',
    duration: 1.5, // 秒
  })
}
function sticky() {
  Notification.warning({
    title: '常驻提醒',
    description: '不会自动消失，请点击关闭按钮',
    duration: 0,
  })
}
function msUnit() {
  Notification.info({
    title: '毫秒写法',
    description: '4500ms = 4.5s',
    duration: 4500,
  })
}
</script>

<template>
  <c-flex wrap align="center" :gap="8">
    <c-button @click="shortToast">短 (1.5s)</c-button>
    <c-button @click="sticky">常驻 (duration=0)</c-button>
    <c-button @click="msUnit">毫秒 (4500)</c-button>
  </c-flex>
</template>
```

:::

## 全局配置

`Notification.config(...)` 设置 `maxCount` / `stack` / `pauseOnHover` / `role` / `duration` / `top` / `bottom` / `placement` / `getContainer` 等全局默认值。再次调用以覆盖前一次配置。

:::demo

```vue
<script setup lang="ts">
import { Notification } from '@vaebe/ccui'

function setupStack() {
  Notification.config({ maxCount: 3, stack: true })
  for (let i = 1; i <= 5; i += 1) {
    Notification.info({ title: `第 ${i} 条`, duration: 0 })
  }
}
function setupOffset() {
  Notification.config({ top: 100 })
  Notification.success({ title: '顶部偏移 100px', duration: 3 })
}
function reset() {
  Notification.destroy()
  Notification.config({ maxCount: Infinity, stack: false, top: undefined })
}
</script>

<template>
  <c-flex wrap align="center" :gap="8">
    <c-button @click="setupStack">maxCount=3 + stack</c-button>
    <c-button @click="setupOffset">top=100px</c-button>
    <c-button @click="reset">还原</c-button>
  </c-flex>
</template>
```

:::

## 主动关闭与回调

`open` / 各类型方法都返回 `NotificationHandle`，调用 `handle.close()` 可主动收掉；`onClose` 在关闭时（自动 / 主动 / destroy）触发。

:::demo

```vue
<script setup lang="ts">
import { Notification } from '@vaebe/ccui'
import { ref } from 'vue'

const handle = ref(null)
const closedTimes = ref(0)

function openControlled() {
  handle.value = Notification.info({
    title: '受控通知',
    description: '可手动关，也会触发回调',
    duration: 0,
    onClose() {
      closedTimes.value += 1
    },
  })
}

function closeManually() {
  handle.value?.close()
  handle.value = null
}
</script>

<template>
  <c-flex wrap align="center" :gap="8">
    <c-button @click="openControlled">弹出受控通知</c-button>
    <c-button :disabled="!handle" @click="closeManually">手动关闭</c-button>
    <span style="color: var(--ccui-color-text-secondary)">已关闭：{{ closedTimes }} 次</span>
  </c-flex>
</template>
```

:::

## 全局清空

`Notification.destroy()` 会关闭四个角的全部通知，并卸载容器；下次再调用会重新挂载。

:::demo

```vue
<script setup lang="ts">
import { Notification } from '@vaebe/ccui'

function spam() {
  Notification.info({ title: '左上', description: '内容', placement: 'topLeft' })
  Notification.success({ title: '右上', description: '内容', placement: 'topRight' })
  Notification.warning({ title: '左下', description: '内容', placement: 'bottomLeft' })
  Notification.error({ title: '右下', description: '内容', placement: 'bottomRight' })
}
function clear() {
  Notification.destroy()
}
</script>

<template>
  <c-flex wrap align="center" :gap="8">
    <c-button @click="spam">四角各发一条</c-button>
    <c-button type="danger" @click="clear">全部清空</c-button>
  </c-flex>
</template>
```

:::

## 在组件内使用 useNotification

`useNotification()` 返回 `{ notification, holder }` **对象**（**不是** React 风格元组）。容器渲染在当前 Vue 子树里，自动继承父组件 provide 的 ConfigProvider / 主题等上下文——**与模块级 `notification` 的最大差异**。

::: tip 何时用模块级 vs Hook 版？

- **模块级 `import { Notification } from '@vaebe/ccui'`**：脚手架 / utils / 命令式弹一条，简单直接，但容器走独立 `createApp`，**拿不到调用方 app 的 inject**（自定义 ConfigProvider、主题、locale）。
- **Hook `useNotification()`**：当通知需要继承组件树上下文时用。**必须**在模板中挂 `<component :is="holder" />`。

:::

:::demo

```vue
<script setup lang="ts">
import { useNotification } from '@vaebe/ccui'

const { notification, holder } = useNotification()

function show() {
  notification.success({ title: '继承上下文', description: 'locale / theme 都来自父组件', duration: 3 })
}
</script>

<template>
  <component :is="holder" />
  <c-button type="primary" @click="show">弹出（继承上下文）</c-button>
</template>
```

:::

## 原地更新

全局方法和组合式函数都返回同一种句柄。更新保留原位置，设置新的时长会重新计时。调用 `handle.close()` 可立即移除。需要继承局部主题时，挂载 `useNotification()` 返回的 `holder`。

:::demo

```vue
<script setup lang="ts">
import { Notification } from '@vaebe/ccui'

function save() {
  const handle = Notification.info({ title: '保存中', duration: 0 })
  setTimeout(() => handle.update({ type: 'success', title: '保存成功', duration: 2 }), 800)
}
</script>

<template>
  <c-button @click="save">保存</c-button>
</template>
```

:::

## API

### Methods

| 方法名               | 说明                                                          | 类型                         |
| -------------------- | ------------------------------------------------------------- | ---------------------------- |
| Notification.open    | 通用入口，传 `NotificationOptions`，返回 `NotificationHandle` | `Notification.open(options)` |
| Notification.info    | info 类型                                                     | `Notification.info(options)` |
| Notification.success | success 类型                                                  | `Notification.success(...)`  |
| Notification.warning | warning 类型                                                  | `Notification.warning(...)`  |
| Notification.error   | error 类型                                                    | `Notification.error(...)`    |
| Notification.config  | 全局默认值配置                                                | `Notification.config(cfg)`   |
| Notification.destroy | 关闭并卸载所有通知容器                                        | `Notification.destroy()`     |

### Types

#### UseNotificationReturn

| 字段         | 说明                                                                           | 类型              |
| ------------ | ------------------------------------------------------------------------------ | ----------------- |
| notification | 与全局 `notification` 同 API：`info/success/warning/error/open/config/destroy` | `NotificationApi` |
| holder       | 必须挂到模板：`<component :is="holder" />`                                     | `Component`       |

#### NotificationOptions

| 字段         | 说明                                                                                      | 类型                                     | 默认值       |
| ------------ | ----------------------------------------------------------------------------------------- | ---------------------------------------- | ------------ |
| title        | 通知标题（建议必填）                                                                      | `string`                                 | —            |
| description  | 通知正文                                                                                  | `string \| VNode`                        | —            |
| type         | 类型：`info` / `success` / `warning` / `error`                                            | `NotificationType`                       | `'info'`     |
| placement    | 6 位置：`top` / `topRight` / `topLeft` / `bottom` / `bottomRight` / `bottomLeft`          | `NotificationPlacement`                  | `'topRight'` |
| duration     | 停留时长。≤100 按秒，>100 按毫秒；`0` 不自动关闭                                          | `number`                                 | `4.5`        |
| showClose    | 是否显示关闭按钮                                                                          | `boolean`                                | `true`       |
| icon         | 自定义 icon 名（覆盖默认类型图标）                                                        | `string`                                 | `''`         |
| customClass  | 自定义类名                                                                                | `string`                                 | `''`         |
| onClose      | 关闭时回调                                                                                | `() => void`                             | —            |
| role         | DOM `role` + `aria-live`（`alert` → `assertive`；`status` → `polite`）                    | `'alert' \| 'status'`                    | `'alert'`    |
| pauseOnHover | 鼠标悬停暂停自动关闭计时器                                                                | `boolean`                                | `true`       |
| classNames   | 为指定区域添加类名，可用区域为 `root`、`icon`、`content`、`close`                         | `Partial<Record<区域名, string>>`        | —            |
| styles       | 设置与 `classNames` 相同区域的内联样式                                                    | `Partial<Record<区域名, CSSProperties>>` | —            |
| ui           | 为指定区域添加类名，可用区域为 `root`、`icon`、`content`、`close`、`title`、`description` | `Partial<Record<区域名, string>>`        | —            |
| unstyled     | 是否移除默认外观                                                                          | `boolean`                                | `false`      |

#### NotificationGlobalConfig

通过 `Notification.config({...})` 设置；优先级低于单次 `open()` 选项。

| 字段         | 说明                                      | 类型                    | 默认值       |
| ------------ | ----------------------------------------- | ----------------------- | ------------ |
| duration     | 默认停留时长（秒）                        | `number`                | `4.5`        |
| maxCount     | 单 placement 最多并发条数，超出顶掉最旧   | `number`                | `Infinity`   |
| stack        | 视觉堆叠模式（容器加 `--stack` modifier） | `boolean`               | `false`      |
| pauseOnHover | 全局默认 `pauseOnHover`                   | `boolean`               | `true`       |
| role         | 全局默认 `role`                           | `'alert' \| 'status'`   | `'alert'`    |
| placement    | 全局默认弹出位置                          | `NotificationPlacement` | `'topRight'` |
| top          | 顶部偏移（仅作用于 `top*` placement）     | `number \| string`      | —            |
| bottom       | 底部偏移（仅作用于 `bottom*` placement）  | `number \| string`      | —            |
| getContainer | 自定义挂载父节点                          | `() => HTMLElement`     | `body`       |

#### NotificationHandle

| 字段   | 说明               | 类型                                                               |
| ------ | ------------------ | ------------------------------------------------------------------ |
| update | 更新当前内容和状态 | `(patch: Partial<Omit<NotificationOptions, 'placement'>>) => void` |
| close  | 主动关闭该通知     | `() => void`                                                       |
