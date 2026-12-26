# Bubble 消息气泡

展示用户提问、助手回复或系统提示。点击“查看详情”展开回复中的安排。

## 一问一答

:::demo

```vue
<script setup lang="ts">
import { CcButton } from '@vaebe/ccui'
import { ref } from 'vue'
import { CcBubble } from '@vaebe/ccui-ai'

const expanded = ref(false)
</script>

<template>
  <cc-bubble role="user" content="今天的会议有什么结论？" />
  <cc-bubble>
    <template #header>会议助手</template>
    下周三上线新版。
    <p v-if="expanded">周一完成验收，周二准备公告。周三上午先开放给测试团队，下午根据反馈决定是否全量开放。</p>
    <template #footer>
      <cc-button size="sm" @click="expanded = !expanded">{{ expanded ? '收起' : '查看详情' }}</cc-button>
    </template>
  </cc-bubble>
</template>
```

:::

## API

### 按需引入

```ts
import { CcBubble, type BubbleProps } from '@vaebe/ccui-ai/bubble'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性      | 类型         | 默认值        | 说明                                                          |
| --------- | ------------ | ------------- | ------------------------------------------------------------- |
| role      | `BubbleRole` | `'assistant'` | 决定消息的布局和默认角色名称。                                |
| roleLabel | `string`     | —             | 自定义角色的无障碍名称。                                      |
| content   | `string`     | —             | 纯文本正文。                                                  |
| ui        | `object`     | —             | 为 `root`、`avatar`、`header`、`content`、`footer` 指定类名。 |
| unstyled  | `boolean`    | `false`       | 关闭组件的默认外观。                                          |

### Slots

| 插槽    | 作用域参数 | 说明                        |
| ------- | ---------- | --------------------------- |
| default | —          | 替换正文，可嵌入 Markdown。 |
| header  | —          | 显示名称和时间。            |
| avatar  | —          | 显示头像。                  |
| footer  | —          | 放置消息操作。              |

### 相关类型

```ts
type BubbleRole = 'assistant' | 'user' | 'system'
```

用户消息背景可用 `--ccui-bubble-bg` 调整。主题与语言沿用外层 `CcConfigProvider`。
