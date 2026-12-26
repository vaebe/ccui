# CcVoiceInput 语音输入

应用可在等待麦克风授权时禁用按钮。下例用“允许”模拟授权，组件本身不会访问麦克风，也不做语音识别。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcVoiceInput } from '@vaebe/ccui-ai'
const recording = ref(false)
const pending = ref(false)
function allow() {
  recording.value = true
  pending.value = false
}
</script>
<template>
  <cc-voice-input :recording="recording" :disabled="pending" @start="pending = true" @stop="recording = false" />
  <button v-if="pending" @click="allow">允许</button>
</template>
```

:::

## API

`recording` 控制录音状态，`disabled` 禁用按钮，均为布尔值且默认关闭。`startLabel` 和 `stopLabel` 可替换两种状态下的按钮文字。

点击或键盘激活时，未录音触发 `start`，正在录音触发 `stop`。两者均无参数。应用确认操作成功后更新 `recording`。

从 `@vaebe/ccui-ai/voice-input` 或 `@vaebe/ccui-ai` 导入 `CcVoiceInput` 和类型 `VoiceInputProps`。`ui` 支持为 root、icon、label 传入类名。`unstyled` 关闭默认外观，保留结构与交互。
