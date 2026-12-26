# Markdown 富文本

把收到的片段依次追加到 `content`。组件使用 `markstream-vue` 流式渲染，代码块还没写完就能阅读。替换或清空 `content` 即可切换回答。

:::demo

```vue
<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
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

## API

从 `@vaebe/ccui-ai/markdown` 导入 `CcMarkdown` 和类型 `MarkdownProps`。引入 `@vaebe/ccui/style.css` 和 `@vaebe/ccui-ai/style.css`。

- `content` 必填字符串。原始 HTML 按文本显示，链接支持相对路径、HTTP、HTTPS、mailto 和 tel，图片只显示替代文字，不自动访问远程资源。
- `highlight` 默认开启，按需加载常用语言高亮。关闭可只展示代码。
- `math`、`mermaid` 默认关闭。开启后按需加载对应扩展。公式支持 `$...$`、`$$...$$` 和 `math` 代码块，图表使用 `mermaid` 代码块。公式使用 MathML，图表使用静态图片。
- `#code="{ content, language }"` 替换普通代码块。比如用 `<template #code="{ content }"><pre>{{ content }}</pre></template>` 显示纯文本。请勿把用户输入直接交给 v-html。
- `ui` 支持 root、table 类名。`unstyled` 去掉默认外观并传给内置内容组件。
