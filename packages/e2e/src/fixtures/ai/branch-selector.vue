<script setup lang="ts">
import { ref } from 'vue'
import { CcBranchSelector, type BranchChange } from '@vaebe/ccui-ai'
const target = ref<BranchChange>()
const current = ref<string | number>('a')
const branches = ref(['a', 'b', 'c'])
</script>
<template>
  <CcBranchSelector message-id="reply" :branch-ids="branches" :current-id="current" @change="target = $event" />
  <p v-if="target">{{ target.messageId }}/{{ target.branchId }}</p>
  <button v-if="target" @click="current = target.branchId">Accept</button>
  <button @click="branches = []">Clear</button>
</template>
