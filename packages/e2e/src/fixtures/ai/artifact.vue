<script setup lang="ts">
import { ref } from 'vue'
import { CcArtifact, type ArtifactItem } from '@vaebe/ccui-ai'
const artifact: ArtifactItem = { id: 'report', title: '项目周报', content: '周五上线' }
const selected = ref<ArtifactItem>()
</script>
<template>
  <cc-artifact :artifact="artifact" @open="selected = $event" />
  <output>{{ selected?.id }}</output>
</template>
