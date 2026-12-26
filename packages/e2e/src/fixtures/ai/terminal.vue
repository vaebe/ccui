<script setup lang="ts">
import { ref } from 'vue'
import { CcTerminal } from '@vaebe/ccui-ai'
const output = ref('开始处理')
</script>
<template>
  <cc-terminal call-id="A" :output="output" />
  <button @click="output += '\n处理完毕'">追加输出</button>
</template>
