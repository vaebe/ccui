# Markdown 富文本

把收到的片段依次追加到 `content`。组件使用 `markstream-vue` 流式渲染，代码块还没写完就能阅读。替换或清空 `content` 即可切换回答。

## 流式输出

:::demo

```vue
<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { CcButton } from '@vaebe/ccui'
import { CcMarkdown } from '@vaebe/ccui-ai'

const content = ref('**会议纪要**\n\n~~~js\nconst done = true')
const ending = '\n~~~\n\n| 日期 | 任务 |\n| --- | --- |\n| 周三 | 上线 |\n\n~~~math\nx^2\n~~~'
const full = content.value + ending
const playing = ref(false)
let timer: number

function replay() {
  content.value = ''
  playing.value = true
  timer = window.setInterval(() => {
    content.value = full.slice(0, content.value.length + 3)
    if (content.value === full) {
      window.clearInterval(timer)
      playing.value = false
    }
  }, 90)
}
onUnmounted(() => window.clearInterval(timer))
</script>

<template>
  <cc-button :disabled="playing" @click="replay">{{ playing ? '生成中…' : '模拟流式输出' }}</cc-button>
  <CcMarkdown :content="content" math />
</template>
```

:::

## 自定义代码块

使用 `#code` 替换默认代码块。下面的示例在代码上方显示语言名称，保留原始缩进，不显示复制按钮。

:::demo

```vue
<script setup lang="ts">
import { CcMarkdown } from '@vaebe/ccui-ai'

const message = '~~~ts\nconst tasks = [\n  "整理会议纪要",\n  "发送待办清单",\n]\n~~~'
</script>

<template>
  <CcMarkdown :content="message">
    <template #code="{ content, language }">
      <strong>{{ language || '纯文本' }}</strong>
      <pre><code>{{ content }}</code></pre>
    </template>
  </CcMarkdown>
</template>
```

:::

## API

### 按需引入

```ts
import { CcMarkdown, type MarkdownProps } from '@vaebe/ccui-ai/markdown'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性      | 类型                                | 默认值  | 说明                                                                   |
| --------- | ----------------------------------- | ------- | ---------------------------------------------------------------------- |
| content   | `string`                            | 必填    | 当前回答的完整 Markdown 文本。流式更新时保留已收到的内容。             |
| highlight | `boolean`                           | `true`  | 为内置代码块开启语法高亮。未指定语言或语言不受支持时显示纯文本。       |
| math      | `boolean`                           | `false` | 将行内公式 `$...$`、独立公式 `$$...$$` 和 `math` 代码块渲染为 MathML。 |
| mermaid   | `boolean`                           | `false` | 将 `mermaid` 代码块渲染成静态图表。                                    |
| ui        | `{ root?: string; table?: string }` | —       | 为根元素和表格滚动容器分别添加类名。                                   |
| unstyled  | `boolean`                           | `false` | 关闭默认外观，同时传给内置代码块、公式和图表组件。                     |

### Slots

| 插槽 | 作用域参数                              | 说明                                                                          |
| ---- | --------------------------------------- | ----------------------------------------------------------------------------- |
| code | `{ content: string; language: string }` | 自定义代码块。`content` 只包含当前代码块的正文，`language` 是围栏标记的语言。 |

启用 `math` 或 `mermaid` 时，对应的代码块由专用组件渲染，不经过 `code` 插槽。关闭时可以用插槽接管。

### 内容安全

- 原始 HTML 按文本显示。自定义插槽中也应使用文本插值，避免将模型输出传给 `v-html`。
- Markdown 图片只显示替代文字，不自动请求图片地址。
- 链接支持相对路径、`http:`、`https:`、`mailto:` 和 `tel:`。
