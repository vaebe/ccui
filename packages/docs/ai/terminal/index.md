# CcTerminal 终端输出

传入完整的当前输出。停止时应用保留已有内容。组件只显示文本，不执行命令。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcTerminal } from '@vaebe/ccui-ai'
const output = ref('开始处理')
</script>
<template>
  <cc-terminal call-id="A" :output="output" />
  <button @click="output += '\n处理完毕'">追加输出</button>
</template>
```

:::

## API

从 `@vaebe/ccui-ai/terminal` 或主入口导入 `CcTerminal` 和 `TerminalProps`。

必填字符串 `callId` 标识本次调用。`output` 必填，类型为 `string`，保留换行。

可用字符串 `label` 替换默认标题。`ui` 支持 root、content 区域的类名，`unstyled` 关闭默认外观。无插槽。

无事件。按 Tab 聚焦文本区，用方向键滚动长内容。
