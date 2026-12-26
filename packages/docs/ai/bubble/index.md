# CcBubble 消息气泡

用一条消息展示提问、助手回复或系统提示。应用负责提供内容、保存记录和处理底部操作。

## 一问一答

:::demo

```vue
<script setup lang="ts">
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

## 按需使用

```ts
import { CcBubble, type BubbleProps, type BubbleRole } from '@vaebe/ccui-ai/bubble'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

也可从 `@vaebe/ccui-ai` 按名导入，或用默认导出的插件一次注册全部 AI 组件。配置 `Vue3CCUIResolver()` 后可直接使用 `<cc-bubble>`。语言和主题沿用外层 `CcConfigProvider`。

## 属性

| 名称      | 类型                                                | 说明                             |
| --------- | --------------------------------------------------- | -------------------------------- |
| role      | `'user' \| 'assistant' \| 'system'`                 | 消息角色，默认为 `assistant`     |
| roleLabel | `string`                                            | 自定义无障碍名称，默认随语言切换 |
| content   | `string`                                            | 纯文本，保留换行                 |
| ui        | `Ui<'avatar' \| 'header' \| 'content' \| 'footer'>` | 为内部区域和 root 传入类名       |
| unstyled  | `boolean`                                           | 关闭默认外观，保留布局           |

## 插槽

默认插槽替代 `content`。用 `avatar` 放头像、`header` 放名称和时间、`footer` 放操作。用户消息背景可用 `--ccui-bubble-bg` 调整。
