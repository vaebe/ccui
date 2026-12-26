# CcFileCard 文件卡片

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcFileCard, type FileInfo } from '@vaebe/ccui-ai'
const file: FileInfo = { id: 7, name: '会议记录.pdf', size: '12 KB', description: '最终版' }
const selected = ref<FileInfo>()
</script>
<template>
  <cc-file-card :file="file" @open="selected = $event" />
  <output>{{ selected?.id }}</output>
</template>
```

:::

## API

必填属性 `file` 接收 `FileInfo`。`id` 为字符串或数字，`name` 为文件名。可选的 `size` 和 `description` 是应用格式化好的字符串。下载、预览和权限检查由应用处理。

点击文件名触发 `open(file)`，返回完整记录。默认插槽接收 `{ file }`，替换描述。

从 `@vaebe/ccui-ai` 导入 `FileCardProps`。用 `ui` 为 root、title、content、detail 添加类名，`unstyled` 关闭默认外观。
