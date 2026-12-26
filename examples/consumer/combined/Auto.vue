<script setup lang="ts">
import { ref } from 'vue'
import { enUS, zhCN } from '@vaebe/ccui'

const alternate = ref(false)
const open = ref(false)
const sent = ref('')
function switchTheme() {
  alternate.value = !alternate.value
  open.value = true
}
</script>

<template>
  <c-config-provider
    :locale="alternate ? enUS : zhCN"
    :theme="{ mode: alternate ? 'dark' : 'light', token: { primary: alternate ? '#185538' : '#554433' } }"
  >
    <c-config-provider :theme="{ palette: 'clay' }">
      <c-button type="primary" @click="switchTheme">Switch</c-button>
      <cc-sender @send="sent = $event" />
      <c-modal v-model:visible="open" title="Settings">Changed</c-modal>
      <output>{{ sent }}</output>
    </c-config-provider>
  </c-config-provider>
</template>
