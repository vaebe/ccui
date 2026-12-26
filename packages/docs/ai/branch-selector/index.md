# BranchSelector 消息分支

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

### 按需引入

```ts
import { CcBranchSelector, type BranchSelectorProps } from '@vaebe/ccui-ai/branch-selector'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性      | 类型                                    | 默认值  | 说明                                                 |
| --------- | --------------------------------------- | ------- | ---------------------------------------------------- |
| messageId | `string \| number`                      | 必填    | 所属消息的唯一标识。                                 |
| branchIds | `readonly (string \| number)[] \| null` | —       | 按展示顺序排列的唯一分支标识。空列表禁用切换。       |
| currentId | `string \| number \| null`              | —       | 当前分支，找不到匹配项时显示破折号并禁用切换。       |
| disabled  | `boolean`                               | `false` | 禁用两个方向的按钮。                                 |
| ui        | `object`                                | —       | 为 `root`、`previous`、`next`、`position` 指定类名。 |
| unstyled  | `boolean`                               | `false` | 关闭组件的默认外观。                                 |

### Events

| 事件   | 回调参数               | 触发时机                               |
| ------ | ---------------------- | -------------------------------------- |
| change | `target: BranchChange` | 点击上一分支或下一分支时返回目标标识。 |

### 相关类型

```ts
type BranchChange = { messageId: string | number; branchId: string | number }
```

数字 `1` 和字符串 `'1'` 表示不同分支。到达首尾时，对应方向的按钮禁用。
