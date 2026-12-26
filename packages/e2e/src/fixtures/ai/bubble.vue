<script setup lang="ts">
import { ref } from 'vue'
import { ConfigProvider, enUS, zhCN } from '@vaebe/ccui'
import { CcBubble } from '@vaebe/ccui-ai'
const alternate = ref(false)
const expanded = ref(false)
</script>
<template>
  <ConfigProvider
    :locale="alternate ? enUS : zhCN"
    :theme="{ mode: alternate ? 'dark' : 'light', token: { text: alternate ? '#abcdef' : '#123456' } }"
  >
    <button @click="alternate = !alternate">Switch</button>
    <CcBubble role="user" content="进度如何？" />
    <CcBubble>
      <template #header>来自团队</template>
      {{ expanded ? 'a'.repeat(256) : '准备就绪。' }}
      <template #footer
        ><button @click="expanded = !expanded">{{ expanded ? '收起' : '展开' }}</button></template
      >
    </CcBubble>
  </ConfigProvider>
</template>
