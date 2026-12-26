<script setup lang="ts">
import { ref } from 'vue'
import { CcMarkdown } from '@vaebe/ccui-ai'
const content = ref('~~~text\nhello')
</script>
<template>
  <button @click="content += '\n~~~\n\n| Key | Value |\n|---|---|\n| A | ' + 'x'.repeat(150) + ' |'">追加</button>
  <CcMarkdown :content="content" style="width: 250px" :ui="{ table: 'scroll' }">
    <template #code="{ content, language }"
      ><mark>{{ language }}-{{ content }}</mark></template
    >
  </CcMarkdown>
</template>
