# 图标

从 `@vaebe/ccui-icons` 按名称导入 Vue 组件。图标默认继承文字颜色，单独用作按钮时，请给按钮设置可读名称。

<script setup>
import { Bot, Chat, FileText, Folder, Sparkles, TaskDone } from '@vaebe/ccui-icons'
</script>

<div style="display:flex; gap:24px; flex-wrap:wrap">
  <Bot :size="28" /><Chat :size="28" /><FileText :size="28" /><Folder :size="28" /><Sparkles :size="28" /><TaskDone :size="28" />
</div>

```vue
<script setup>
import { Bot, Chat, FileText, Folder, Sparkles, TaskDone } from '@vaebe/ccui-icons'
</script>

<template>
  <Bot :size="28" />
  <Chat :size="28" />
  <FileText :size="28" />
  <Folder :size="28" />
  <Sparkles :size="28" />
  <TaskDone :size="28" />
</template>
```

查看 [Icon 图标组件](/components/icon/) 的尺寸和旋转用法。
