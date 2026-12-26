# Sender 消息输入框

试着输入 `@` 选择同事，或输入 `/` 选择指令。按 ↑、↓ 切换，Enter 插入，Esc 关闭列表并保留草稿。Shift + Enter 换行。也可以拖入或粘贴文件，点击图片文件名预览。

:::demo

```vue
<script setup lang="ts">
import { CcButton, CcTag } from '@vaebe/ccui'
import { ref } from 'vue'
import { Sparkles, Mic, Brain, Clock } from '@vaebe/ccui-icons'
import { CcSender, type SuggestionItem } from '@vaebe/ccui-ai'

const draft = ref('')
const files = ref<File[]>([])
const options: SuggestionItem[] = [
  { trigger: '@', label: '小王' },
  { trigger: '/', label: '摘要' },
]
const running = ref(false)
const status = ref('')
const model = ref('快速')
function toggleModel() {
  model.value = model.value === '快速' ? '深入' : '快速'
}
function send(text: string, attachments: File[]) {
  running.value = true
  status.value = `${model.value}模式正在处理「${text}」，共 ${attachments.length} 个附件`
  draft.value = ''
  files.value = []
}
function finish() {
  running.value = false
  status.value = '本轮已结束'
}
</script>

<template>
  <cc-sender
    v-model="draft"
    v-model:files="files"
    :suggestions="options"
    :running="running"
    @send="send"
    @stop="status = '等待应用确认停止'"
  >
    <template #tags><cc-tag>会议记录</cc-tag></template>
    <template #toolbar>
      <button data-sender-tool type="button" title="插入摘要指令" aria-label="插入摘要指令" @click="draft = '/摘要 '">
        <Sparkles :size="18" />
      </button>
    </template>
    <template #model>
      <button
        data-sender-tool
        type="button"
        :title="model + '模式，点击切换'"
        :aria-label="model + '模式，点击切换'"
        @click="toggleModel"
      >
        <Brain v-if="model === '深入'" :size="18" /><Clock v-else :size="18" />
      </button>
    </template>
    <template #voice>
      <button
        data-sender-tool
        type="button"
        title="模拟语音输入"
        aria-label="模拟语音输入"
        @click="draft += '整理会议记录'"
      >
        <Mic :size="18" />
      </button>
    </template>
  </cc-sender>
  <p v-if="status">{{ status }}</p>
  <cc-button v-if="running" @click="finish">模拟应用回传结束</cc-button>
</template>
```

:::

## API

### 按需引入

```ts
import { CcSender, type SenderProps } from '@vaebe/ccui-ai/sender'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性        | 类型                        | 默认值     | 说明                                                        |
| ----------- | --------------------------- | ---------- | ----------------------------------------------------------- |
| modelValue  | `string`                    | `''`       | 用 `v-model` 绑定草稿。                                     |
| files       | `File[]`                    | `[]`       | 用 `v-model:files` 绑定本地附件。                           |
| running     | `boolean`                   | `false`    | 生成期间把发送操作切换为停止。                              |
| disabled    | `boolean`                   | `false`    | 禁用内置输入和操作。                                        |
| suggestions | `readonly SuggestionItem[]` | —          | 输入触发符后显示匹配项。                                    |
| placeholder | `string`                    | `输入消息` | 输入框提示。                                                |
| sendLabel   | `string`                    | `发送`     | 发送按钮的提示和无障碍名称。                                |
| stopLabel   | `string`                    | `停止`     | 停止按钮的提示和无障碍名称。                                |
| ui          | `object`                    | —          | 为 `root`、`tags`、`editor`、`toolbar`、`action` 指定类名。 |
| unstyled    | `boolean`                   | `false`    | 关闭组件的默认外观。                                        |

### Events

| 事件              | 回调参数                      | 触发时机                                                      |
| ----------------- | ----------------------------- | ------------------------------------------------------------- |
| update:modelValue | `text: string`                | 编辑草稿或插入建议后更新。                                    |
| update:files      | `files: File[]`               | 附件增删时更新。                                              |
| send              | `text: string, files: File[]` | 提交原始文本和文件数组副本。应用负责上传、发送和清空草稿。    |
| stop              | —                             | 请求停止。等待期间按钮禁用，应用确认后将 running 设为 false。 |
| select            | `item: SuggestionItem`        | 选择建议并插入文字时返回原始记录。                            |

### Slots

| 插槽    | 作用域参数 | 说明                     |
| ------- | ---------- | ------------------------ |
| tags    | —          | 文本区上方的上下文标签。 |
| toolbar | —          | 工具栏中的附加操作。     |
| model   | —          | 模型选择入口。           |
| voice   | —          | 发送按钮旁的语音入口。   |

### 相关类型

```ts
type SuggestionItem = { trigger: '@' | '/'; label: string; value?: string }
```

### 工具栏与尺寸

自定义图标按钮添加 `data-sender-tool` 可沿用附件按钮的尺寸与悬停样式。请同时设置 `aria-label` 和 `title`。通过 `--ccui-sender-max-height` 设置文本区最大高度（默认八行），通过 `--ccui-sender-radius` 调整圆角。
