# CcWelcome 欢迎内容

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Sparkles, ArrowRight } from '@vaebe/ccui-icons'
import { CcWelcome } from '@vaebe/ccui-ai'
const started = ref(false)
</script>

<template>
  <cc-welcome description="粘贴一段会议记录，提取决定、负责人和截止日期。">
    <template #title
      ><span style="display: inline-flex; align-items: center; gap: 10px"
        ><Sparkles :size="22" />欢迎回来</span
      ></template
    >
    <cc-button @click="started = true">整理会议<ArrowRight :size="16" /></cc-button>
  </cc-welcome>
  <p v-if="started">请选择会议记录。</p>
</template>
```

:::

## API

可选字符串属性 `title` 和 `description` 分别提供标题和说明，同名插槽优先。默认插槽放入应用提供的入口按钮或 CcPrompts。

从 `@vaebe/ccui-ai/welcome` 或包根导入组件和 `WelcomeProps`。用 `ui` 为 root、title、description 传入类名，`unstyled` 关闭默认外观并保留布局。
