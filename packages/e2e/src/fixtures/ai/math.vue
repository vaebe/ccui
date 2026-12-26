<script setup lang="ts">
import { ref } from 'vue'
import { CcMath, CcMarkdown } from '@vaebe/ccui-ai'
const invalid = ref(false)
</script>
<template>
  <button @click="invalid = true">修改</button>
  <CcMath :content="invalid ? 'x^{' : 'x^2'" />
  <section><CcMarkdown content="~~~math&#10;x^2&#10;~~~" :math="invalid" /></section>
</template>
