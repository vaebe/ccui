# Approval 授权选择

先展示操作与目标，再让用户选择。选择后两个按钮都会锁定。点击“模拟应用确认”移除操作区，再次授权时应使用新的调用标识。

:::demo

```vue
<script setup lang="ts">
import { CcButton } from '@vaebe/ccui'
import { ref } from 'vue'
import { CcApproval, type ApprovalDecision } from '@vaebe/ccui-ai'
const choice = ref<ApprovalDecision>()
const confirmed = ref(false)
</script>
<template>
  <p>保存会议摘要到 摘要.md</p>
  <cc-approval
    v-if="!confirmed"
    call-id="meeting"
    operation="保存会议摘要"
    target="摘要.md"
    @decide="choice = $event"
  />
  <cc-button v-if="choice && !confirmed" @click="confirmed = true">模拟应用确认</cc-button>
  <p v-if="confirmed">{{ choice?.decision === 'approve' ? '已同意' : '已取消' }}</p>
</template>
```

:::

## API

### 按需引入

```ts
import { CcApproval, type ApprovalProps } from '@vaebe/ccui-ai/approval'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性      | 类型               | 默认值  | 说明                                                            |
| --------- | ------------------ | ------- | --------------------------------------------------------------- |
| callId    | `string \| number` | 必填    | 本次调用的唯一标识。重试时使用新标识。                          |
| operation | `string`           | 必填    | 操作名称。                                                      |
| target    | `string`           | 必填    | 操作对象，例如文件路径。                                        |
| pending   | `boolean`          | `false` | 恢复等待确认的状态，暂时禁止操作。                              |
| labels    | `Labels`           | —       | 覆盖同意、拒绝和等待文案。                                      |
| ui        | `object`           | —       | 为 `root`、`actions`、`approve`、`reject`、`waiting` 指定类名。 |
| unstyled  | `boolean`          | `false` | 关闭组件的默认外观。                                            |

### Events

| 事件   | 回调参数                     | 触发时机                                               |
| ------ | ---------------------------- | ------------------------------------------------------ |
| decide | `decision: ApprovalDecision` | 用户同意或拒绝时触发，每个调用在同一实例中只提交一次。 |

### 相关类型

```ts
type ToolInvocation = { callId: string | number; operation: string; target: string }
type ApprovalDecision = ToolInvocation & { decision: 'approve' | 'reject' }
type Labels = Partial<Record<'approve' | 'reject' | 'waiting', string>>
```
