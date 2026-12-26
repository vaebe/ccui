<script setup lang="ts">
import { ref } from 'vue'
import { CcLinkPreview, type LinkInfo } from '@vaebe/ccui-ai'
const link: LinkInfo = { title: '阅读指南', url: 'https://example.org/guide', description: '入门教程' }
const selected = ref<LinkInfo>()
</script>
<template>
  <cc-link-preview :link="link" @open="selected = $event" />
  <output>{{ selected?.url }}</output>
</template>
