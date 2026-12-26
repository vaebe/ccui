<script setup lang="ts">
import { ref } from 'vue'
import { CcContextUsage } from '@vaebe/ccui-ai'
const used = ref<number>()
</script>
<template>
  <cc-context-usage :used="used" :limit="100" />
  <button @click="used = 0">清空</button>
  <button @click="used = 120">超出</button>
</template>
