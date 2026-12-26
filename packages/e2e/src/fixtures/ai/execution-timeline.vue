<script setup lang="ts">
import { ref } from 'vue'
import { CcExecutionTimeline, type ExecutionEntry } from '@vaebe/ccui-ai'
const entries = ref<ExecutionEntry[]>([{ callId: 'A', title: '保存摘要', status: 'failed', result: '只读目录' }])
</script>
<template>
  <cc-execution-timeline :entries="entries" />
  <button
    :disabled="entries.length > 1"
    @click="entries.push({ callId: 'B', title: '保存摘要', status: 'success', result: '已写入副本' })"
  >
    追加重试记录
  </button>
</template>
