# ToolResult 工具结果

应用保留首次错误，并决定重试是否需要重新授权。示例模拟直接重试成功，不会访问文件。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcToolResult } from '@vaebe/ccui-ai'
const retried = ref(false)
const opened = ref(false)
</script>
<template>
  <cc-tool-result
    call-id="first"
    operation="保存"
    target="摘要.md"
    status="failed"
    content="磁盘空间不足"
    retryable
    @retry="retried = true"
  />
  <cc-tool-result
    v-if="retried"
    call-id="second"
    operation="保存"
    target="摘要.md"
    status="success"
    openable
    @open="opened = true"
  />
  <p v-if="opened">会议摘要示例内容</p>
</template>
```

:::

## API

### 按需引入

```ts
import { CcToolResult, type ToolResultProps } from '@vaebe/ccui-ai/tool-result'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性      | 类型               | 默认值  | 说明                                                |
| --------- | ------------------ | ------- | --------------------------------------------------- |
| callId    | `string \| number` | 必填    | 本次调用的唯一标识。重试时使用新标识。              |
| operation | `string`           | 必填    | 操作名称。                                          |
| target    | `string`           | 必填    | 操作对象，例如文件路径。                            |
| status    | `ToolResultStatus` | 必填    | 本次执行的最终状态。                                |
| content   | `string`           | —       | 结果正文，未传时显示 target。                       |
| retryable | `boolean`          | `false` | 失败时显示重试按钮。                                |
| openable  | `boolean`          | `false` | 成功时显示查看按钮。                                |
| labels    | `Labels`           | —       | 覆盖状态、操作和等待文案。                          |
| ui        | `object`           | —       | 为 `root`、`status`、`content`、`action` 指定类名。 |
| unstyled  | `boolean`          | `false` | 关闭组件的默认外观。                                |

### Events

| 事件  | 回调参数               | 触发时机                                     |
| ----- | ---------------------- | -------------------------------------------- |
| retry | `call: ToolInvocation` | 请求重试。同一实例对每个调用只发出一次请求。 |
| open  | `call: ToolInvocation` | 查看成功的执行结果。                         |

### Slots

| 插槽    | 作用域参数       | 说明           |
| ------- | ---------------- | -------------- |
| default | `ToolInvocation` | 替换结果正文。 |

### 相关类型

```ts
type ToolInvocation = { callId: string | number; operation: string; target: string }
type ToolResultStatus = 'success' | 'failed' | 'stopped'
type Labels = Partial<Record<ToolResultStatus | 'retry' | 'open' | 'waiting', string>>
```
