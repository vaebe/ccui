# 编辑、媒体与系统

[清单 09](../../../../packages/icons/scripts/plan.mjs) 共 60 个独立语义，包括 20 个编辑、20 个媒体和 20 个设置与反馈图标。本目录新增 59 个，麦克风 Mic 沿用上一级的 mic.svg。

## 旧入口映射

[旧内置集合](../../../../packages/icons/src/mdi-collection.ts) 中以下 6 个入口归本批。新图形使用 24 单位画布和 1.8 可调描边，颜色跟随按钮文字。

| 旧入口               | 新组件      | 用途与差异                                 |
| -------------------- | ----------- | ------------------------------------------ |
| mdi:alert-circle     | AlertCircle | 实心圆改为线框圆，错误原因用文字说明       |
| mdi:calendar-outline | Calendar    | 日期选择，保留页眉和一个日期标记           |
| mdi:check-circle     | CheckCircle | 成功状态改为线框圆，独立对勾用 Check       |
| mdi:clock-outline    | Clock       | 时间选择，保留两根指针                     |
| mdi:close-circle     | CloseCircle | 失败状态改为线框圆，普通关闭用 Close       |
| mdi:loading          | Loading     | 四分之三圆弧，旋转和减少动效由外部控件决定 |

## 工具栏示例

按钮提供名称。禁用时显示原因，录音出错时同时显示图标和错误文字。

```vue
<script setup>
import { ref } from 'vue'
import { AlertCircle, Bold, Mic, MicOff, Settings } from '@vaebe/ccui-icons'

defineProps({ recordingError: { type: String, default: '' } })
const emit = defineEmits(['record', 'settings'])
const bold = ref(false)
</script>

<template>
  <div role="group" aria-label="编辑与录音">
    <button type="button" aria-label="加粗" :aria-pressed="bold" @click="bold = !bold">
      <Bold />
    </button>
    <button type="button" :disabled="!!recordingError" @click="emit('record')">
      <MicOff v-if="recordingError" />
      <Mic v-else />
      {{ recordingError ? '录音不可用' : '开始录音' }}
    </button>
    <button type="button" aria-label="设置" @click="emit('settings')"><Settings /></button>
  </div>
  <p v-if="recordingError" role="alert"><AlertCircle />{{ recordingError }}</p>
  <p :style="{ fontWeight: bold ? 'bold' : 'normal' }">会议纪要</p>
</template>
```

[生成、测试与预览命令](../../icons.md#源图与批次)
