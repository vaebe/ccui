# Attachments 附件

将文件拖到下方区域，或聚焦后粘贴文件。点击图片名称打开本地预览，按 Esc 关闭。

:::demo

```vue
<script setup lang="ts">
import { CcButton } from '@vaebe/ccui'
import { ref } from 'vue'
import { CcAttachments } from '@vaebe/ccui-ai'

const picker = ref<HTMLInputElement>()
const files = ref<File[]>([])
function pick(event: Event) {
  const input = event.target as HTMLInputElement
  files.value.push(...Array.from(input.files ?? []))
  input.value = ''
}
</script>

<template>
  <input ref="picker" type="file" multiple hidden @change="pick" />
  <cc-button size="sm" @click="picker?.click()">选择文件</cc-button>
  <p>已选择 {{ files.length }} 个文件</p>
  <cc-attachments v-model="files" style="border: 1px dashed var(--ccui-border); border-radius: 10px; padding: 12px" />
</template>
```

:::

## API

### 按需引入

```ts
import { CcAttachments, type AttachmentsProps } from '@vaebe/ccui-ai/attachments'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性       | 类型      | 默认值  | 说明                                              |
| ---------- | --------- | ------- | ------------------------------------------------- |
| modelValue | `File[]`  | `[]`    | 用 `v-model` 绑定本地文件列表。                   |
| disabled   | `boolean` | `false` | 禁止增删，仍允许预览图片。                        |
| label      | `string`  | `附件`  | 附件组的无障碍名称。                              |
| ui         | `object`  | —       | 为 `root`、`item`、`preview`、`remove` 指定类名。 |
| unstyled   | `boolean` | `false` | 关闭组件的默认外观。                              |

### Events

| 事件              | 回调参数        | 触发时机                           |
| ----------------- | --------------- | ---------------------------------- |
| update:modelValue | `files: File[]` | 拖入、粘贴或移除文件后返回新列表。 |
| preview           | `file: File`    | 打开图片预览时触发。               |
| remove            | `file: File`    | 返回被移除的文件，不操作服务器。   |
