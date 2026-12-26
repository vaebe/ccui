# @vaebe/ccui-ai

Vue 3 个人 AI 助手界面组件。安装同版本的 `@vaebe/ccui` 和 `@vaebe/ccui-ai`，由应用提供数据和执行操作。

```vue
<script setup lang="ts">
import { CcConfigProvider, enUS } from '@vaebe/ccui'
import { CcBubble } from '@vaebe/ccui-ai'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
</script>

<template>
  <CcConfigProvider :locale="enUS">
    <CcBubble role="user" content="Hello" />
    <CcBubble>How can I help?</CcBubble>
  </CcConfigProvider>
</template>
```

支持 `app.use(AI)` 全量注册、`@vaebe/ccui-ai/bubble` 子路径和 `Vue3CCUIResolver()` 自动导入。
