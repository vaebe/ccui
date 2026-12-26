<script setup lang="ts">
import { ref } from 'vue'
import { CcMarkdown } from '@vaebe/ccui-ai'
const content = ref('~~~text\nhello')
const stream = new URLSearchParams(location.search).has('stream')
const chunks = [
  '~~~js\n  const text = "' + 'x'.repeat(240),
  '"\n\t// end\n~~~\n\n| Key | Value |\n|---|---|\n| A | ' + 'y'.repeat(180),
  ' |\n\n~~~math\nx^{',
  '2}\n~~~\n\n~~~mermaid\ngraph TD;A-->',
  'B\n~~~',
]
const count = ref(1)
</script>
<template>
  <template v-if="stream">
    <button v-if="count < chunks.length" @click="count++">追加</button>
    <CcMarkdown data-testid="stream" :content="chunks.slice(0, count).join('')" math mermaid />
    <CcMarkdown v-if="count === chunks.length" data-testid="complete" :content="chunks.join('')" math mermaid />
  </template>

  <template v-else>
    <button @click="content += '\n~~~\n\n| Key | Value |\n|---|---|\n| A | ' + 'x'.repeat(150) + ' |'">追加</button>
    <CcMarkdown :content="content" style="width: 250px" :ui="{ table: 'scroll' }">
      <template #code="{ content, language }"
        ><mark>{{ language }}-{{ content }}</mark></template
      >
    </CcMarkdown>
  </template>
</template>
