# CcAudioWaveform 音频波形

用应用提供的振幅绘制波形。点击“录音”加载一组模拟数据，点击“清除”恢复空状态。

:::demo

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { CcAudioWaveform } from '@vaebe/ccui-ai'
const samples = ref<number[]>([])
</script>
<template>
  <cc-audio-waveform :samples="samples" :ui="{ bar: 'sample' }" />
  <button @click="samples = [0, -0.5, 2]">录音</button>
  <button @click="samples = []">清除</button>
</template>
```

:::

## API

`samples` 接收 `readonly number[]`，建议传入按时间顺序整理的短数组。每个样本取绝对值并限制在 0 至 1，非有限值按静音处理。零振幅保留短线，空数组或缺省时显示空状态。应用负责采集与更新。

`label` 设置波形的无障碍名称，`emptyLabel` 设置空状态文字。

从 `@vaebe/ccui-ai/audio-waveform` 或 `@vaebe/ccui-ai` 导入 `CcAudioWaveform` 和类型 `AudioWaveformProps`。`ui` 支持为 root、bar、empty 传入类名。`unstyled` 关闭默认外观，保留结构与交互。
