# CcThinking 生成摘要

只传入可以公开的摘要。用户按 Tab 聚焦标题后，用 Enter 或空格切换展开状态。生成结束时保留原来的展开状态。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcThinking } from '@vaebe/ccui-ai'
const active = ref(true)
</script>
<template>
  <cc-thinking :generating="active" summary="正在整理会议记录中的待办事项。" />
  <cc-button @click="active = !active">切换生成状态</cc-button>
</template>
```

:::

## API

从 `@vaebe/ccui-ai/thinking` 导入 `CcThinking` 和类型 `ThinkingProps`。

- `generating` 为布尔值，默认 false，表示已生成。`label` 可覆盖内置状态文字。
- 字符串 `summary` 提供摘要，默认插槽优先。两者都没有时只显示状态。
- `ui` 可设置 root、status、summary 的类名。`unstyled` 关闭默认外观，保留键盘焦点。无自定义事件。
