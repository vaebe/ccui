# Message 全局提示

轻量的全局反馈提示，从顶部弹入，几秒后自动消失。适合用于操作成功 / 失败的简短确认，不打断用户操作。

## 基本使用

调用 `Message.info` / `success` / `warning` / `error` / `loading` 即可弹出对应类型的提示。

:::demo

```vue
<script setup lang="ts">
import { Message } from '@vaebe/ccui'

function showInfo() {
  Message.info('这是一条信息')
}
function showSuccess() {
  Message.success('操作成功')
}
function showWarning() {
  Message.warning('注意：磁盘空间不足')
}
function showError() {
  Message.error('保存失败，请稍后重试')
}
</script>

<template>
  <c-flex wrap align="center" :gap="8">
    <c-button @click="showInfo">Info</c-button>
    <c-button type="primary" @click="showSuccess">Success</c-button>
    <c-button @click="showWarning">Warning</c-button>
    <c-button type="danger" @click="showError">Error</c-button>
  </c-flex>
</template>
```

:::

## 加载中

`Message.loading` 用于异步操作前的占位提示，自动播放旋转图标。

:::demo

```vue
<script setup lang="ts">
import { Message } from '@vaebe/ccui'

function showLoading() {
  Message.loading('加载中…')
}
</script>

<template>
  <c-button @click="showLoading">Loading</c-button>
</template>
```

:::

## 自定义停留时长

第二个参数推荐传**秒**；传 `0` 时不会自动关闭，需要手动调用返回的 `close()`。

::: tip 单位规则

- `duration ≤ 100` 视为「秒」（如 `3` → 3 秒、`1.5` → 1.5 秒）
- `duration > 100` 视为「毫秒」（如 `3000`、`8000`）
- `duration === 0` 永远表示不自动关闭

:::

:::demo

```vue
<script setup lang="ts">
import { Message } from '@vaebe/ccui'

function shortToast() {
  Message.success('1 秒后消失', 1) // 秒
}
function longToast() {
  Message.info('停留 8 秒', 8)
}
function msUnit() {
  Message.info('毫秒写法', 5000) // > 100 按 ms 处理
}
</script>

<template>
  <c-flex wrap align="center" :gap="8">
    <c-button @click="shortToast">短 (1s)</c-button>
    <c-button @click="longToast">长 (8s)</c-button>
    <c-button @click="msUnit">毫秒 (5000)</c-button>
  </c-flex>
</template>
```

:::

## 弹出位置

支持 6 个位置：`top` / `topLeft` / `topRight` / `bottom` / `bottomLeft` / `bottomRight`。默认 `top`。

:::demo

```vue
<script setup lang="ts">
import { Message } from '@vaebe/ccui'
function pop(p) {
  Message.open({ content: `placement: ${p}`, placement: p, duration: 2 })
}
</script>

<template>
  <c-flex wrap align="center" :gap="8">
    <c-button @click="pop('top')">top</c-button>
    <c-button @click="pop('topLeft')">topLeft</c-button>
    <c-button @click="pop('topRight')">topRight</c-button>
    <c-button @click="pop('bottom')">bottom</c-button>
    <c-button @click="pop('bottomLeft')">bottomLeft</c-button>
    <c-button @click="pop('bottomRight')">bottomRight</c-button>
  </c-flex>
</template>
```

:::

## 全局配置

`Message.config(...)` 可一次性设定 `maxCount` / `stack` / `pauseOnHover` / `role` / `duration` / `top` / `bottom` / `getContainer` 等全局默认值。再次调用以覆盖前一次配置。

:::demo

```vue
<script setup lang="ts">
import { Message } from '@vaebe/ccui'

function setupStack() {
  Message.config({ maxCount: 3, stack: true })
  for (let i = 1; i <= 5; i += 1) Message.info(`第 ${i} 条`, 0)
}

function setupOffset() {
  Message.config({ top: 100 }) // 顶部偏移 100px
  Message.success('从顶 100px 处弹出', 2)
}

function reset() {
  Message.destroy()
  Message.config({ maxCount: Infinity, stack: false, top: undefined })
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

## 主动关闭

当 `duration` 设为 `0`，或希望提前关闭时，使用调用返回的 `MessageHandle`。

:::demo

```vue
<script setup lang="ts">
import { Message } from '@vaebe/ccui'
import { ref } from 'vue'

const handle = ref(null)

function openSticky() {
  handle.value = Message.open({
    content: '这条不会自动消失',
    type: 'warning',
    duration: 0,
  })
}

function closeSticky() {
  handle.value?.close()
  handle.value = null
}
</script>

<template>
  <c-flex wrap align="center" :gap="8">
    <c-button @click="openSticky">弹出常驻提示</c-button>
    <c-button @click="closeSticky" :disabled="!handle">手动关闭</c-button>
  </c-flex>
</template>
```

:::

## 监听关闭操作

`showClose` 显示关闭图标；`onClose` 在关闭（自动 / 主动）时触发，用于清理或埋点。

:::demo

```vue
<script setup lang="ts">
import { Message } from '@vaebe/ccui'
import { ref } from 'vue'

const closedCount = ref(0)

function withClose() {
  Message.open({
    content: '5 秒后自动关，可点击关闭按钮提前关闭',
    type: 'info',
    duration: 5000,
    showClose: true,
    onClose() {
      closedCount.value += 1
    },
  })
}
</script>

<template>
  <c-flex wrap align="center" :gap="12">
    <c-button @click="withClose">弹出可关闭提示</c-button>
    <span style="color: var(--ccui-color-text-secondary)">已关闭：{{ closedCount }} 次</span>
  </c-flex>
</template>
```

:::

## 全局清空

`Message.destroy()` 关闭所有当前显示的提示并卸载容器；下次再调用 `Message.*` 会重新挂载。

:::demo

```vue
<script setup lang="ts">
import { Message } from '@vaebe/ccui'

function spawnFive() {
  for (let i = 1; i <= 5; i += 1) {
    Message.info(`第 ${i} 条`)
  }
}
function destroyAll() {
  Message.destroy()
}
</script>

<template>
  <c-flex wrap align="center" :gap="8">
    <c-button @click="spawnFive">连发 5 条</c-button>
    <c-button type="danger" @click="destroyAll">全部清空</c-button>
  </c-flex>
</template>
```

:::

## 在组件内使用 useMessage

`useMessage()` 返回 `{ message, holder }` **对象**（**不是** React 的 `[modal, contextHolder]` 元组）。容器渲染在当前 Vue 子树里，自动继承父组件 provide 的 ConfigProvider / 主题等上下文——**与模块级 `message` 的最大差异**。

::: tip 何时用模块级 vs Hook 版？

- **模块级 `import { Message } from '@vaebe/ccui'`**：脚手架 / utils / 命令式弹一条，简单直接，但容器走独立 `createApp`，**拿不到调用方 app 的 inject**（如自定义 ConfigProvider、主题、locale）。
- **Hook `useMessage()`**：当弹层需要继承组件树上下文（深色主题、自定义 locale、自定义 ConfigProvider）时用。**必须**在模板中挂 `<component :is="holder" />`。

:::

:::demo

```vue
<script setup lang="ts">
import { useMessage } from '@vaebe/ccui'

const { message, holder } = useMessage()

function show() {
  message.success('我能拿到 ConfigProvider 的 locale', 2)
}
</script>

<template>
  <component :is="holder" />
  <c-button type="primary" @click="show">弹出（继承上下文）</c-button>
</template>
```

:::

## 原地更新

全局方法和组合式函数都返回同一种句柄。更新保留原位置，设置新的时长会重新计时。调用 `handle.close()` 可立即移除。需要继承局部主题时，挂载 `useMessage()` 返回的 `holder`。

:::demo

```vue
<script setup lang="ts">
import { Message } from '@vaebe/ccui'

function save() {
  const handle = Message.loading('保存中', 0)
  setTimeout(() => handle.update({ type: 'success', content: '保存成功', duration: 2 }), 800)
}
</script>

<template>
  <c-button @click="save">保存</c-button>
</template>
```

:::

## API

### Methods

| 方法名          | 说明                                                    | 类型                                  |
| --------------- | ------------------------------------------------------- | ------------------------------------- |
| Message.open    | 通用入口，传完整 `MessageOptions`，返回 `MessageHandle` | `Message.open(options)`               |
| Message.info    | 信息（默认 3 秒），返回 `MessageHandle`                 | `Message.info(content, duration?)`    |
| Message.success | 成功                                                    | `Message.success(content, duration?)` |
| Message.warning | 警告                                                    | `Message.warning(content, duration?)` |
| Message.error   | 错误                                                    | `Message.error(content, duration?)`   |
| Message.loading | 加载（带旋转图标）                                      | `Message.loading(content, duration?)` |
| Message.config  | 全局默认值配置                                          | `Message.config(cfg)`                 |
| Message.destroy | 关闭全部当前提示并卸载容器                              | `Message.destroy()`                   |

### Types

#### UseMessageReturn

| 字段    | 说明                                                                              | 类型         |
| ------- | --------------------------------------------------------------------------------- | ------------ |
| message | 与全局 `message` 同 API：`info/success/warning/error/loading/open/config/destroy` | `MessageApi` |
| holder  | 必须挂到模板：`<component :is="holder" />`                                        | `Component`  |

#### MessageOptions

| 字段         | 说明                                                                                 | 类型                                     | 默认值    |
| ------------ | ------------------------------------------------------------------------------------ | ---------------------------------------- | --------- |
| content      | 提示内容（必填）                                                                     | `string \| VNode`                        | —         |
| type         | 类型：`info` / `success` / `warning` / `error` / `loading`                           | `MessageType`                            | `'info'`  |
| duration     | 停留时长。≤100 按秒，>100 按毫秒；`0` 不自动关闭                                     | `number`                                 | `3`       |
| showClose    | 是否显示关闭按钮                                                                     | `boolean`                                | `false`   |
| icon         | 自定义 icon 名（覆盖默认类型图标）                                                   | `string`                                 | `''`      |
| customClass  | 自定义类名，便于做样式覆盖                                                           | `string`                                 | `''`      |
| onClose      | 关闭时回调（自动 / 主动 / destroy 都会触发）                                         | `() => void`                             | —         |
| key          | 标识，便于以同一 key 替换已存在的提示                                                | `string \| number`                       | —         |
| placement    | 6 位置之一：`top` / `topLeft` / `topRight` / `bottom` / `bottomLeft` / `bottomRight` | `MessagePlacement`                       | `'top'`   |
| role         | DOM `role` + `aria-live`（`alert` → `assertive`；`status` → `polite`）               | `'alert' \| 'status'`                    | `'alert'` |
| pauseOnHover | 鼠标悬停暂停自动关闭计时器                                                           | `boolean`                                | `true`    |
| classNames   | 为指定区域添加类名，可用区域为 `root`、`icon`、`content`                             | `Partial<Record<区域名, string>>`        | —         |
| styles       | 设置与 `classNames` 相同区域的内联样式                                               | `Partial<Record<区域名, CSSProperties>>` | —         |
| ui           | 为指定区域添加类名，可用区域为 `root`、`icon`、`content`、`close`                    | `Partial<Record<区域名, string>>`        | —         |
| unstyled     | 是否移除默认外观                                                                     | `boolean`                                | `false`   |

#### MessageGlobalConfig

通过 `Message.config({...})` 设置；优先级低于单次 `open()` 选项。

| 字段         | 说明                                      | 类型                  | 默认值     |
| ------------ | ----------------------------------------- | --------------------- | ---------- |
| duration     | 默认停留时长（秒）                        | `number`              | `3`        |
| maxCount     | 单 placement 最多并发条数，超出顶掉最旧   | `number`              | `Infinity` |
| stack        | 视觉堆叠模式（容器加 `--stack` modifier） | `boolean`             | `false`    |
| pauseOnHover | 全局默认 `pauseOnHover`                   | `boolean`             | `true`     |
| role         | 全局默认 `role`                           | `'alert' \| 'status'` | `'alert'`  |
| top          | 顶部偏移（仅作用于 `top*` placement）     | `number \| string`    | —          |
| bottom       | 底部偏移（仅作用于 `bottom*` placement）  | `number \| string`    | —          |
| getContainer | 自定义挂载父节点                          | `() => HTMLElement`   | `body`     |

#### MessageHandle

| 字段   | 说明               | 类型                                                          |
| ------ | ------------------ | ------------------------------------------------------------- |
| update | 更新当前内容和状态 | `(patch: Partial<Omit<MessageOptions, 'placement'>>) => void` |
| close  | 主动关闭该提示     | `() => void`                                                  |
