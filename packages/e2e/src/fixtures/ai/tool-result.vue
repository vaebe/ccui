<script setup lang="ts">
import { ref } from 'vue'
import { CcToolResult, type ToolInvocation } from '@vaebe/ccui-ai'
const events = ref<string[]>([])
function record(e: ToolInvocation) {
  events.value.push([e.callId, e.operation, e.target].join(':'))
}
</script>
<template>
  <CcToolResult
    call-id="first"
    operation="保存"
    target="摘要.md"
    status="failed"
    content="磁盘已满"
    retryable
    @retry="record"
  />
  <CcToolResult call-id="second" operation="保存" target="新摘要.md" status="success" openable @open="record" />
  <CcToolResult
    call-id="third"
    operation="保存"
    target="草稿.md"
    status="stopped"
    content="保留草稿"
    retryable
    openable
  />
  <output>{{ events.join(',') }}</output>
</template>
