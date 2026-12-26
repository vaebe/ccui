# Terminal 终端输出

传入完整的当前输出。停止时应用保留已有内容。组件只显示文本，不执行命令。

:::demo

```vue
<script setup lang="ts">
import { CcButton } from '@vaebe/ccui'
import { ref } from 'vue'
import { CcTerminal } from '@vaebe/ccui-ai'
const output = ref('开始处理会议记录')
</script>
<template>
  <cc-terminal call-id="A" :output="output" />
  <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px">
    <cc-button size="sm" :disabled="output.includes('处理完毕')" @click="output += '\n提取 3 条待办\n处理完毕'"
      >追加输出</cc-button
    >
    <cc-button size="sm" @click="output = '开始处理会议记录'">重置</cc-button>
  </div>
</template>
```

:::

## API

### 按需引入

```ts
import { CcTerminal, type TerminalProps } from '@vaebe/ccui-ai/terminal'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性     | 类型      | 默认值     | 说明                                 |
| -------- | --------- | ---------- | ------------------------------------ |
| callId   | `string`  | 必填       | 关联的调用标识。                     |
| output   | `string`  | 必填       | 终端输出的完整文本，保留空格与换行。 |
| label    | `string`  | `终端输出` | 标题文字。                           |
| ui       | `object`  | —          | 为 `root`、`content` 指定类名。      |
| unstyled | `boolean` | `false`    | 关闭组件的默认外观。                 |
