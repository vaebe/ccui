# CcSender 消息输入框

试着输入 `@` 选择同事，或输入 `/` 选择指令。按 ↑、↓ 切换，Enter 插入，Esc 关闭列表并保留草稿。Shift + Enter 换行。也可以拖入或粘贴文件，点击图片文件名预览。

:::demo

```vue
<script setup lang="ts">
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

从 `@vaebe/ccui-ai/sender` 导入 `CcSender` 和 `SenderProps`。也可从包根入口导入。

| 属性                              | 说明                                                                     |
| --------------------------------- | ------------------------------------------------------------------------ |
| v-model                           | 草稿字符串，默认空。发送后由应用决定何时清空                             |
| v-model:files                     | `File[]`，默认空。可只发送文件                                           |
| suggestions                       | [SuggestionItem](../suggestion/) 数组，按光标前的触发符和文字过滤        |
| running                           | 应用传入生成状态。为真时显示停止按钮，按 Enter 不发送                    |
| disabled                          | 禁用编辑、附件增删、发送和停止                                           |
| placeholder、sendLabel、stopLabel | 提示文字和操作名称，未传时使用当前语言                                   |
| ui、unstyled                      | 可为 root、tags、editor、toolbar、action 指定类名。unstyled 关闭默认外观 |

`send(text, files)` 返回原始文本和文件数组副本。应用负责上传、发送请求和更新 `running`。点击停止只触发一次 `stop()`，按钮保持禁用直到应用将 `running` 改回 false。选择建议后触发 `select(item)`。

`tags` 放在输入框内的文本区上方，`toolbar`、`model` 和 `voice` 分别提供工具、模型和语音入口。插槽内操作由应用处理。给图标按钮加上 `data-sender-tool` 可复用附件按钮的尺寸和悬停样式，同时设置 `aria-label` 和 `title` 说明用途。用 `--ccui-sender-max-height` 调整文本区最大高度（默认八行），用 `--ccui-sender-radius` 调整外框圆角。
