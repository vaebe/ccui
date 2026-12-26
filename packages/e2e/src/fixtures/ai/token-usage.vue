<script setup lang="ts">
import { ref } from 'vue'
import { CcTokenUsage } from '@vaebe/ccui-ai'
const input = ref<number>()
const limit = ref(258000)
</script>
<template>
  <cc-token-usage :input="input" :output="0" />
  <button @click="input = 12">更新</button>
  <cc-token-usage :total="0" label="本轮" />
  <cc-token-usage :total="229000" :limit="limit" label="上下文窗口" />
  <button @click="limit = 100000">切换模型</button>
</template>
