<script setup lang="ts">
import { ref } from 'vue'
import { CcFileCard, type FileInfo } from '@vaebe/ccui-ai'
const file: FileInfo = { id: 7, name: '会议记录.pdf', size: '12 KB', description: '最终版' }
const selected = ref<FileInfo>()
</script>
<template>
  <cc-file-card :file="file" @open="selected = $event" />
  <output>{{ selected?.id }}</output>
</template>
