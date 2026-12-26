# Upload 上传

文件上传控件。提供文件选择、拖拽接收、文件列表、删除四个核心能力。可以通过 `customRequest` 或 `action` 执行上传；两者均未提供时，业务侧可通过 `update:fileList` 自行发请求并回写状态。

## 基本使用

`v-model:fileList` 绑定文件列表，点击按钮选择文件。

`percent` 以百分比文字显示进度。需要分片上传或断点续传时，请在 `customRequest` 中处理。文件选择框不支持选择整个目录。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const list = ref<Array<{ uid: string; name: string; status?: string }>>([])
</script>

<template>
  <c-upload v-model:fileList="list" />
  <pre style="margin-top: 12px; font-size: 12px">{{ list }}</pre>
</template>
```

:::

## 拖拽上传

`drag` 把按钮替换成拖拽区，支持点击 / 拖拽两种触发。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const list = ref<Array<{ uid: string; name: string }>>([])
</script>

<template>
  <c-upload v-model:fileList="list" drag />
</template>
```

:::

## 照片墙

`listType="picture-card"` 把列表渲染成网格卡片（104×104），适合相册 / 头像批量上传 / 产品图等场景。有 `url` 字段时渲染缩略图，否则渲染占位图标；点击卡片或按 Enter 触发 `preview`，点击右上角的关闭按钮移除。示例只使用本地文件，关闭预览后会释放临时地址。

:::demo

```vue
<script setup lang="ts">
import { ref, onBeforeUnmount, watch } from 'vue'

const localUrl = ref('')
const previewState = ref({ visible: false, current: 0 })
function clearPhoto() {
  if (localUrl.value) URL.revokeObjectURL(localUrl.value)
  localUrl.value = ''
}
function previewPhoto(file: { raw?: File }) {
  clearPhoto()
  if (file.raw) localUrl.value = URL.createObjectURL(file.raw)
  previewState.value = { visible: true, current: 0 }
}
onBeforeUnmount(clearPhoto)
watch(
  () => previewState.value.visible,
  (visible) => {
    if (!visible) clearPhoto()
  },
  { flush: 'post' },
)
</script>

<template>
  <c-upload list-type="picture-card" multiple accept="image/*" trigger-text="选择照片" @preview="previewPhoto" />
  <c-image-preview v-if="localUrl" v-model:preview="previewState" :items="[localUrl]">
    <span />
  </c-image-preview>
</template>
```

:::

## 多选与文件类型限制

`multiple` 允许多选；`accept` 会传给 native `<input>`，拖放文件也会按相同的扩展名或 MIME 规则过滤。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const list = ref<Array<{ uid: string; name: string }>>([])
</script>

<template>
  <c-upload v-model:fileList="list" multiple accept="image/*" />
</template>
```

:::

## 数量与大小限制

- `max-count` 限制总数，超出的文件被丢弃 + 触发 `reject(file, 'maxCount')`
- `max-size` 限制单文件字节数，超出 + 触发 `reject(file, 'maxSize')`
- `before-upload` 同步过滤函数，返回 `false` 拒收 + 触发 `reject(file, 'beforeUpload')`

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const list = ref<Array<{ uid: string; name: string }>>([])

function onReject(file: File, reason: string) {
  alert(`拒绝 ${file.name}: ${reason}`)
}

function checkExt(file: File) {
  return file.name.endsWith('.txt')
}
</script>

<template>
  <c-upload
    v-model:fileList="list"
    multiple
    :max-count="3"
    :max-size="1024 * 1024"
    :before-upload="checkExt"
    @reject="onReject"
  />
</template>
```

:::

## 持续上传中状态

`default-status="uploading"` 让每个新文件初始为 uploading 状态。业务发完真实请求后，自己改为 `done` / `error`。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'

const list = ref<Array<{ uid: string; name: string; status: string; percent: number }>>([])

function onChange(file: { uid: string }, next: typeof list.value) {
  list.value = next
  // 模拟一个 1.5s 的上传
  const target = list.value.find((f) => f.uid === file.uid)
  if (target && target.status === 'uploading') {
    setTimeout(() => {
      target.percent = 100
      target.status = 'done'
    }, 1500)
  }
}
</script>

<template>
  <c-upload :fileList="list" default-status="uploading" @change="onChange" />
</template>
```

:::

## 自定义触发器

default slot 替换默认按钮（拖拽模式下 default slot 不生效）。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const list = ref<Array<{ uid: string; name: string }>>([])
</script>

<template>
  <c-upload v-model:fileList="list">
    <c-button type="primary">上传文件</c-button>
  </c-upload>
</template>
```

:::

## 自定义列表项

`itemRender` slot 完全自渲列表，参数 `{ item, remove }`。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const list = ref<Array<{ uid: string; name: string }>>([])
</script>

<template>
  <c-upload v-model:fileList="list" multiple>
    <template #itemRender="{ item, remove }">
      <li
        style="display:flex;align-items:center;gap:8px;padding:6px;background:var(--ccui-color-bg-container);border:1px solid var(--ccui-color-border-secondary);border-radius:4px;margin-top:6px"
      >
        <c-icon name="FileText" :size="16" />
        <span style="flex:1">{{ item.name }}</span>
        <c-button size="small" @click="remove">移除</c-button>
      </li>
    </template>
  </c-upload>
</template>
```

:::

## 禁用状态

`disabled` 关掉点击 / 拖拽 / 列表项的移除按钮。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
const list = ref([{ uid: '1', name: 'preset.txt', status: 'done' }])
</script>

<template>
  <c-upload :fileList="list" disabled />
</template>
```

:::

## API

### Props

| 属性名          | 说明                                                                                  | 类型                                                                                                     | 默认值                       |
| --------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ---------------------------- |
| fileList        | 受控文件列表，支持 `v-model:fileList`                                                 | `UploadFile[]`                                                                                           | —                            |
| defaultFileList | 非受控初始列表                                                                        | `UploadFile[]`                                                                                           | `[]`                         |
| accept          | 接受的文件类型（传给 native input.accept）                                            | `string`                                                                                                 | `''`                         |
| name            | 原生文件输入的表单字段名                                                              | `string`                                                                                                 | —                            |
| capture         | 移动端原生文件输入的采集来源提示                                                      | `'user' \| 'environment'`                                                                                | —                            |
| multiple        | 是否允许多选                                                                          | `boolean`                                                                                                | `false`                      |
| disabled        | 是否禁用                                                                              | `boolean`                                                                                                | `false`                      |
| maxCount        | 最大文件数；`0` 表示不限                                                              | `number`                                                                                                 | `0`                          |
| maxSize         | 单文件最大字节数；`0` 表示不限                                                        | `number`                                                                                                 | `0`                          |
| beforeUpload    | 过滤函数（同步/异步）；返回 false 拒收                                                | `(file: File, fileList: File[]) => boolean \| Promise<boolean>`                                          | —                            |
| drag            | 是否渲染拖拽区域代替按钮                                                              | `boolean`                                                                                                | `false`                      |
| showUploadList  | 是否渲染文件列表                                                                      | `boolean`                                                                                                | `true`                       |
| listType        | 列表展示形态；`picture` 行内显示缩略图；`picture-card` 网格卡片（104×104）            | `'text' \| 'picture' \| 'picture-card'`                                                                  | `'text'`                     |
| defaultStatus   | 新加文件的初始 status；业务可改为 'uploading' 让组件持续显示加载态                    | `'uploading' \| 'done' \| 'error'`                                                                       | `'done'`                     |
| triggerText     | 默认按钮文案                                                                          | `string`                                                                                                 | `点击上传`                   |
| dragText        | 拖拽区文案                                                                            | `string`                                                                                                 | `点击或拖拽文件到此区域上传` |
| removeText      | 列表项删除按钮的 aria-label 前缀                                                      | `string`                                                                                                 | `删除`                       |
| customRequest   | 自定义上传函数；可返回取消句柄，异常会转为 `error` 状态                               | `(options: CustomRequestOptions) => void \| UploadRequestHandle \| Promise<void \| UploadRequestHandle>` | —                            |
| action          | 上传地址；未传 customRequest 时用默认 XHR POST                                        | `string`                                                                                                 | `''`                         |
| ui              | 为指定区域添加类名，可用区域为 `root`、`trigger`、`list`、`item`、`preview`、`remove` | `Partial<Record<区域名, string>>`                                                                        | —                            |
| unstyled        | 是否移除默认外观                                                                      | `boolean`                                                                                                | `false`                      |

### Events

| 事件名          | 说明                       | 回调参数                                                                                    |
| --------------- | -------------------------- | ------------------------------------------------------------------------------------------- |
| update:fileList | 列表变化                   | `(list: UploadFile[])`                                                                      |
| change          | 单文件添加 / 移除时        | `(file: UploadFile, list: UploadFile[])`                                                    |
| remove          | 用户点击移除按钮           | `(file: UploadFile)`                                                                        |
| reject          | 文件被拒收                 | `(file: File, reason: 'accept' \| 'beforeUpload' \| 'maxCount' \| 'maxSize' \| 'multiple')` |
| drop            | 拖拽放下（仅 `drag=true`） | `(e: DragEvent)`                                                                            |
| preview         | 点击文件名或照片卡片时触发 | `(file: UploadFile)`                                                                        |

### Slots

| 插槽名     | 说明                               | 作用域参数                                 |
| ---------- | ---------------------------------- | ------------------------------------------ |
| default    | 自定义触发器（drag=true 时不生效） | —                                          |
| itemRender | 自定义单项渲染                     | `{ item: UploadFile, remove: () => void }` |

### Types

#### UploadFile

| 字段     | 说明                         | 类型                                            |
| -------- | ---------------------------- | ----------------------------------------------- |
| uid      | 唯一标识；组件生成时自动给   | `string`                                        |
| name     | 文件名                       | `string`                                        |
| size     | 字节数                       | `number`                                        |
| type     | MIME                         | `string`                                        |
| status   | 状态                         | `'uploading' \| 'done' \| 'error' \| 'removed'` |
| percent  | 上传进度（0-100）            | `number`                                        |
| url      | 已上传的远端 URL（业务回写） | `string`                                        |
| response | 后端响应（业务回写）         | `unknown`                                       |
| raw      | 原始 File 对象               | `File`                                          |
