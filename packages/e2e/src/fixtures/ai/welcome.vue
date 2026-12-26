<script setup lang="ts">
import { ref } from 'vue'
import { CcWelcome } from '@vaebe/ccui-ai'
const open = ref(false)
</script>
<template>
  <cc-welcome title="欢迎" description="开始第一次对话"><button @click="open = true">开始</button></cc-welcome>
  <p v-if="open">会话已开启</p>
</template>
