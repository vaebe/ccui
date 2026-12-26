# CcMarkdown 富文本

应用保管累积文本。每次把新片段追加到 `content`，组件用 markdown-it 重新解析整段，代码围栏尚未闭合时也能阅读。宽表格和代码块可单独滚动。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcMarkdown } from '@vaebe/ccui-ai'

const content = ref('**会议纪要**\n\n~~~js\nconst done = true')
const end = '\n~~~\n\n| 日期 | 任务 |\n| --- | --- |\n| 周三 | 上线 |\n\n~~~math\nx^2\n~~~'
</script>

<template>
  <cc-button :disabled="content.endsWith(end)" @click="content += end">追加结尾</cc-button>
  <CcMarkdown :content="content" math />
</template>
```

:::

## API

从 `@vaebe/ccui-ai/markdown` 导入 `CcMarkdown` 和类型 `MarkdownProps`。引入 `@vaebe/ccui/style.css` 和 `@vaebe/ccui-ai/style.css`。

- `content` 必填字符串。原始 HTML 按文本显示，链接沿用 markdown-it 校验，图片只显示替代文字，不自动访问远程资源。
- `highlight` 默认开启，按需加载常用语言高亮。关闭可只展示代码。
- `math`、`mermaid` 默认关闭。开启后遇到对应语言的围栏才加载扩展。公式使用 MathML，图表使用静态图片。
- `#code="{ content, language }"` 替换普通代码块。比如用 `<template #code="{ content }"><pre>{{ content }}</pre></template>` 显示纯文本。请勿把用户输入直接交给 v-html。
- `ui` 支持 root、table 类名。`unstyled` 去掉默认外观并传给内置内容组件。
