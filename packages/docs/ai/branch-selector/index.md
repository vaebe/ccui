# CcBranchSelector 消息分支

组件显示当前回复的位置。切换时只发出请求，应用可以等新回复加载成功后再更新当前分支。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcBranchSelector, type BranchChange } from '@vaebe/ccui-ai'

const replies = [
  { id: 'short', text: '周三发布。' },
  { id: 'full', text: '周三上午小范围发布，下午观察反馈。' },
]
const current = ref(replies[0])
function switchReply({ messageId, branchId }: BranchChange) {
  const reply = replies.find((item) => item.id === branchId)
  if (messageId === 'plan' && reply) current.value = reply
}
</script>

<template>
  <p>{{ current.text }}</p>
  <cc-branch-selector
    message-id="plan"
    :branch-ids="replies.map((item) => item.id)"
    :current-id="current.id"
    @change="switchReply"
  />
</template>
```

:::

## API

从 `@vaebe/ccui-ai/branch-selector` 或主入口导入 `CcBranchSelector`、`BranchSelectorProps` 和 `BranchChange`。下表中的 ID 可以是字符串或数字，数字 1 与字符串 '1' 表示不同分支。

| 属性      | 类型                                     | 说明                                           |
| --------- | ---------------------------------------- | ---------------------------------------------- |
| messageId | ID                                       | 必填，当前消息的标识                           |
| branchIds | 只读 ID 数组或 null                      | 按显示顺序提供唯一标识。列表为空时禁用两侧按钮 |
| currentId | ID 或 null                               | 当前分支。未匹配时位置显示为 —，禁止切换       |
| disabled  | boolean                                  | 禁止切换，默认 false                           |
| ui        | `Ui<'previous' \| 'position' \| 'next'>` | 自定义 root、上一分支、位置、下一分支的类名    |
| unstyled  | boolean                                  | 关闭默认外观，保留布局和键盘焦点               |

点击上一分支或下一分支触发 `change({ messageId, branchId }: BranchChange)`，其中 branchId 是目标分支的标识。到达首尾时对应按钮禁用。
