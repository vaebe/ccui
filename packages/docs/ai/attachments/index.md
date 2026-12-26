# CcAttachments 附件

将文件拖到下方区域，或聚焦后粘贴文件。点击图片名称打开本地预览，按 Esc 关闭。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcAttachments } from '@vaebe/ccui-ai'

const files = ref<File[]>([])
function pick(event: Event) {
  const input = event.target as HTMLInputElement
  files.value.push(...Array.from(input.files ?? []))
  input.value = ''
}
</script>

<template>
  <input type="file" multiple aria-label="选择文件" @change="pick" />
  <p>已选择 {{ files.length }} 个文件</p>
  <cc-attachments v-model="files" style="border: 1px dashed currentColor; padding: 12px" />
</template>
```

:::

## API

从 `@vaebe/ccui-ai/attachments` 导入 `CcAttachments` 和 `AttachmentsProps`。

- `v-model` 绑定 `File[]`，默认空。拖放、粘贴或移除后通过 `update:modelValue` 返回新数组。
- `preview(file)` 在打开图片预览时触发。`remove(file)` 返回被移除的文件。组件不上传或删除服务器文件。
- `disabled` 禁止增删，仍可查看图片。`label` 设置附件组的无障碍名称。
- `ui` 可为 root、item、preview、remove 指定类名。`unstyled` 关闭默认外观。
