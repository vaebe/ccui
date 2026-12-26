# AudioWaveform 音频波形

用应用提供的振幅绘制波形。先清除波形，再点击“加载样本”恢复模拟数据。

:::demo

```vue
<script setup lang="ts">
import { CcButton } from '@vaebe/ccui'
import { ref } from 'vue'
import { CcAudioWaveform } from '@vaebe/ccui-ai'
const sample = [0.12, 0.28, 0.5, 0.34, 0.76, 0.92, 0.42, 0.24, 0.18, 0.46, 0.68, 0.31, 0.16, 0.08]
const samples = ref<number[]>(sample)
</script>
<template>
  <cc-audio-waveform :samples="samples" />
  <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px">
    <cc-button size="sm" :disabled="samples.length > 0" @click="samples = sample">加载样本</cc-button>
    <cc-button size="sm" :disabled="!samples.length" @click="samples = []">清除</cc-button>
  </div>
</template>
```

:::

## API

### 按需引入

```ts
import { CcAudioWaveform, type AudioWaveformProps } from '@vaebe/ccui-ai/audio-waveform'
import '@vaebe/ccui/style.css'
import '@vaebe/ccui-ai/style.css'
```

### Props

| 属性       | 类型                | 默认值     | 说明                                                                                             |
| ---------- | ------------------- | ---------- | ------------------------------------------------------------------------------------------------ |
| samples    | `readonly number[]` | —          | 按时间排列，一项对应一根柱。空数组显示占位提示。振幅取绝对值并限制在 1 以内，非有限数按 0 处理。 |
| label      | `string`            | `音频波形` | 波形的无障碍名称。                                                                               |
| emptyLabel | `string`            | `暂无音频` | 无采样时的提示。                                                                                 |
| ui         | `object`            | —          | 为 `root`、`bar`、`empty` 指定类名。                                                             |
| unstyled   | `boolean`           | `false`    | 关闭组件的默认外观。                                                                             |
