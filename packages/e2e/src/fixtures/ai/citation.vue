<script setup lang="ts">
import { ref } from 'vue'
import { CcCitation, CcSources, type SourceItem } from '@vaebe/ccui-ai'
const sources: SourceItem[] = [
  { id: 1, title: '发布计划', url: 'https://example.org/plan' },
  { id: 2, title: '会议记录', description: '周五发布' },
]
const active = ref<SourceItem>()
</script>
<template>
  <p>本周五发布<cc-citation :source-id="2" :sources="sources" @select="active = $event" /></p>
  <cc-sources :sources="sources" :active-id="active?.id" @select="active = $event" />
  <output>{{ active?.title }}</output>
  <cc-citation :sources="sources" :source-id="0" />
</template>
