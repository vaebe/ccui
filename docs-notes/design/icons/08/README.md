# 对话、智能体与文件

[清单 08](../../../../packages/icons/scripts/plan.mjs) 的 70 个图标中，本目录新增 65 个。其余 5 个沿用上一级的 branch、chat-add、file-text、paperclip 和 stop。发送复用 07 的 ArrowUp。

## 旧入口与差异

[旧内置集合](../../../../packages/icons/src/mdi-collection.ts) 没有对话和文件专用图标。下表区分已内置的发送箭头和[图标示例](../../../../packages/docs/components/icon/index.md)中使用的外部图标。使用方仍可传入自己的 Vue 图标组件。

| 旧入口                    | 新组件      | 用途与差异                              |
| ------------------------- | ----------- | --------------------------------------- |
| mdi:arrow-up              | ArrowUp     | 内置发送箭头，按钮提供圆形背景          |
| mdi:message-text-outline  | Chat        | 气泡内保留一条短线，新对话用 ChatAdd    |
| mdi:file-document-outline | FileText    | 折角文档带两行文字，未知文件类型用 File |
| mdi:upload                | Upload      | 托盘上箭头，选择附件用 Paperclip        |
| mdi:download              | Download    | 托盘下箭头，云端下载用 CloudDownload    |
| mdi:cloud-upload          | CloudUpload | 云朵改为空心轮廓                        |
| mdi:cloud-upload-outline  | CloudUpload | 与原实心版共用一个入口                  |

工具调用可用 Tool 标记，等待和执行中分别用 Queue、Execution。Approve、Reject 用盾牌表示授权选择。TaskDone、TaskFailed、TaskPaused、TaskCancelled 用圆角方框表示任务状态，旁边配上状态文字。

## 消息操作

示例通过 `sendIcon` 接受外部组件。按钮提供可读名称，发送与停止共用一个位置。

```vue
<script setup>
import { ref } from 'vue'
import { ArrowUp, Branch, ChatAdd, Stop } from '@vaebe/ccui-icons'

defineProps({ sendIcon: { type: [Object, Function], default: ArrowUp } })
const emit = defineEmits(['send', 'stop', 'new-chat', 'branch'])
const running = ref(false)

function toggle() {
  running.value = !running.value
  emit(running.value ? 'send' : 'stop')
}
</script>

<template>
  <button type="button" :aria-label="running ? '停止' : '发送'" @click="toggle">
    <component :is="running ? Stop : sendIcon" />
  </button>
  <button type="button" aria-label="新对话" @click="emit('new-chat')"><ChatAdd /></button>
  <button type="button" aria-label="从此消息分支" @click="emit('branch')"><Branch /></button>
</template>
```

[生成、测试与预览命令](../../icons.md#源图与批次)
