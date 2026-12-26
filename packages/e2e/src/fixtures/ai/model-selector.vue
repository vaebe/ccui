<script setup lang="ts">
import { ref } from 'vue'
import { CcModelSelector } from '@vaebe/ccui-ai'
const current = ref('fast')
const models = [
  { value: 'fast', label: '快速' },
  { value: 'offline', label: '离线', disabled: true },
  { value: 'deep', label: 'Deep' },
]
</script>
<template>
  <cc-model-selector v-model="current" :options="models" />
  <output>{{ current }}</output>
  <cc-model-selector :options="[]" label="空列表" />
</template>
