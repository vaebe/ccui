<script setup lang="ts">
import { ref } from 'vue'
import { CcConfigProvider, zhCN, enUS, jaJP, koKR } from '@vaebe/ccui'
import { CcApproval, type ApprovalDecision } from '@vaebe/ccui-ai'
const locales = [zhCN, enUS, jaJP, koKR]
const index = ref(0)
const events = ref<string[]>([])
function record(e: ApprovalDecision) {
  events.value.push([e.callId, e.operation, e.target, e.decision].join(':'))
}
</script>
<template>
  <CcConfigProvider :locale="locales[index]">
    <button @click="index++">Switch</button>
    <CcApproval call-id="meeting" target="摘要.md" operation="保存" @decide="record" />
    <output>{{ events.join(',') }}</output>
  </CcConfigProvider>
</template>
