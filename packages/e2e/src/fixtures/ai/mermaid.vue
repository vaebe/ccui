<script setup lang="ts">
import { ref } from 'vue'
import { CcMermaid, CcMarkdown } from '@vaebe/ccui-ai'
const invalid = ref(false)
</script>
<template>
  <button @click="invalid = true">修改</button>
  <CcMermaid :content="invalid ? 'bad diagram' : 'graph TD;A-->B'" />
  <section><CcMarkdown content="~~~mermaid&#10;graph TD;A-->B&#10;~~~" :mermaid="invalid" /></section>
</template>
