<script setup lang="ts">
import { ref } from 'vue'
import { CcPrompts } from '@vaebe/ccui-ai'
const picked = ref<string | number>(0)
const items = [
  { id: 0, label: '会议' },
  { id: 2, label: '每周汇总' },
  { id: 3, label: '停用', disabled: true },
]
</script>
<template>
  <cc-prompts :items="items" @select="picked = $event.id"
    ><template #item="{ item }">选择 {{ item.label }}</template></cc-prompts
  ><output>{{ picked }}</output>
</template>
