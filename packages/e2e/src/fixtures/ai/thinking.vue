<script setup lang="ts">
import { ref } from 'vue'
import { CcThinking } from '@vaebe/ccui-ai'
const generating = ref(true)
</script>
<template>
  <CcThinking :generating="generating" summary="整理会议记录" />
  <button @click="generating = false">完成</button>
</template>
