# CcToolResult 工具结果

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

从 `@vaebe/ccui-ai/tool-result` 导入 `CcToolResult`、`ToolResultProps` 和 `ToolResultStatus`。

- 必填 `callId`（字符串或数字）、`operation` 和 `target`（字符串），以及 `status`（success、failed 或 stopped）。
- 默认插槽接收调用信息，优先于字符串 `content`，未提供时显示目标。停止后仍可传入已有结果。
- `openable` 和 `retryable` 默认 false。成功时可启用查看按钮触发 `open`，失败时可启用重试按钮触发 `retry`。事件均携带 callId、operation、target。每个调用在当前实例仅能请求一次重试。用 Tab 聚焦，Enter 或空格操作。
- `labels` 对象可覆盖 success、failed、stopped、open、retry、waiting 文案。`ui` 可设置 root、status、content、action 的类名。`unstyled` 关闭默认外观。
