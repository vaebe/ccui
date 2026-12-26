# VoiceInput 语音输入

应用可在等待麦克风授权时禁用按钮。下例用“允许”模拟授权，组件本身不会访问麦克风，也不做语音识别。

:::demo

```vue
<script setup lang="ts">
import { CcButton } from '@vaebe/ccui'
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
  <div v-if="pending" style="display:flex; gap:8px; align-items:center">
    <span>模拟麦克风授权</span>
    <cc-button size="sm" @click="pending = false">取消</cc-button>
    <cc-button size="sm" type="primary" @click="allow">允许</cc-button>
  </div>
</template>
```

:::

## API

### 按需引入

```ts
import { CcVoiceInput, type VoiceInputProps } from '@vaebe/ccui-ai/voice-input'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性       | 类型      | 默认值     | 说明                                  |
| ---------- | --------- | ---------- | ------------------------------------- |
| recording  | `boolean` | `false`    | 录音状态。应用确认启动或停止后更新。  |
| disabled   | `boolean` | `false`    | 等待授权等场景下禁止操作。            |
| startLabel | `string`  | `开始录音` | 开始按钮文字。                        |
| stopLabel  | `string`  | `停止录音` | 停止按钮文字。                        |
| ui         | `object`  | —          | 为 `root`、`icon`、`label` 指定类名。 |
| unstyled   | `boolean` | `false`    | 关闭组件的默认外观。                  |

### Events

| 事件  | 回调参数 | 触发时机               |
| ----- | -------- | ---------------------- |
| start | —        | 未录音时请求开始录音。 |
| stop  | —        | 录音中请求结束录音。   |
