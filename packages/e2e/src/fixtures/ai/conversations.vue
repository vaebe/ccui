<script setup lang="ts">
import { ref } from 'vue'
import { CcConversations } from '@vaebe/ccui-ai'
const picked = ref(0)
const items = [
  { id: 0, label: '会议' },
  { id: 2, label: '每周汇总' },
  { id: 3, label: '停用', disabled: true },
]
</script>
<template>
  <cc-conversations :items="items" v-model="picked"
    ><template #item="{ item }">选择 {{ item.label }}</template></cc-conversations
  ><output>{{ picked }}</output>
</template>
