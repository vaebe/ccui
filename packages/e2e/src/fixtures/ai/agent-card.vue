<script setup lang="ts">
import { ref } from 'vue'
import { CcConfigProvider, enUS, zhCN } from '@vaebe/ccui'
import { CcAgentCard, type AgentCardItem } from '@vaebe/ccui-ai'
const item = ref<AgentCardItem | null>(null)
const selected = ref<string | number>()
const alternate = ref(false)
</script>
<template>
  <CcConfigProvider
    :locale="alternate ? enUS : zhCN"
    :theme="{ mode: alternate ? 'dark' : 'light', token: { text: alternate ? '#abcdef' : '#123456' } }"
  >
    <button @click="item = { id: 0, title: '校对助手', description: '检查文稿' }">Load</button>
    <button @click="alternate = !alternate">Switch</button>
    <button @click="item = { id: 1, title: '旧版', disabled: true }">Disable</button>
    <CcAgentCard :item="item" :selected="selected === item?.id" @select="selected = $event" />
    <output>{{ selected }}</output>
  </CcConfigProvider>
</template>
