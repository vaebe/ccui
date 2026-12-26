<script setup lang="ts">
import { ref } from 'vue'
import { CcConfigProvider } from '@vaebe/ccui'
import { CcSender } from '@vaebe/ccui-ai'
const draft = ref('')
const running = ref(false)
const sends = ref(0)
const stops = ref(0)
const sent = ref('')
function send(_text: string, files: File[]) {
  sends.value++
  running.value = true
  sent.value = files.map((file) => file.name).join(',')
}
</script>
<template>
  <CcConfigProvider>
    <CcSender
      :suggestions="[
        { trigger: '@', label: '小王' },
        { trigger: '@', label: '小李' },
        { trigger: '/', label: '摘要' },
      ]"
      v-model="draft"
      class="composer"
      :running="running"
      @send="send"
      @stop="stops++"
    >
      <template #tags><span>会议记录</span></template>
      <template #model><button>模型</button></template>
      <template #voice><button>语音</button></template>
    </CcSender>
    <output>{{ sends }} / {{ stops }} {{ sent }}</output>
    <button @click="running = false">回传</button>
  </CcConfigProvider>
</template>
