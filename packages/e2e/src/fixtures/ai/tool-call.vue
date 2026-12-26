<script setup lang="ts">
import { ref } from 'vue'
import { CcToolCall, CcApproval, type ToolCallStatus, type ApprovalDecision } from '@vaebe/ccui-ai'
const status = ref<ToolCallStatus>('approval')
function decide(event: ApprovalDecision) {
  status.value = event.decision === 'approve' ? 'running' : 'cancelled'
}
</script>
<template>
  <CcToolCall call-id="meeting" operation="保存" target="摘要.md" :status="status">
    <template #approval="call"><CcApproval v-bind="call" @decide="decide" /></template>
    <template #progress><progress value="1" max="2" /></template>
  </CcToolCall>
</template>
