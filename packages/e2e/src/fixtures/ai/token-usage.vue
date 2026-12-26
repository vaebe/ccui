<script setup lang="ts">
import { ref } from 'vue'
import { CcTokenUsage } from '@vaebe/ccui-ai'
const input = ref<number>()
</script>
<template>
  <cc-token-usage :input="input" :output="0" />
  <button @click="input = 12">更新</button>
  <cc-token-usage :total="0" label="本轮" />
</template>
