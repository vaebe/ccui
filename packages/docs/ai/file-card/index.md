# FileCard 文件卡片

点击文件名选中文件。文件权限检查、预览和下载由应用处理。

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
  <p v-if="selected" role="status">已选择 {{ selected.name }}（{{ selected.size }}）</p>
</template>
```

:::

## API

### 按需引入

```ts
import { CcFileCard, type FileCardProps } from '@vaebe/ccui-ai/file-card'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性     | 类型       | 默认值  | 说明                                               |
| -------- | ---------- | ------- | -------------------------------------------------- |
| file     | `FileInfo` | 必填    | 文件名称、大小和说明。大小传入格式化后的字符串。   |
| ui       | `object`   | —       | 为 `root`、`title`、`content`、`detail` 指定类名。 |
| unstyled | `boolean`  | `false` | 关闭组件的默认外观。                               |

### Events

| 事件 | 回调参数         | 触发时机                   |
| ---- | ---------------- | -------------------------- |
| open | `file: FileInfo` | 点击文件名时返回文件信息。 |

### Slots

| 插槽    | 作用域参数         | 说明           |
| ------- | ------------------ | -------------- |
| default | `{file: FileInfo}` | 替换文件说明。 |

### 相关类型

```ts
type FileInfo = { id: string | number; name: string; size?: string; description?: string }
```
