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
  <cc-config-provider
    :locale="alternate ? enUS : zhCN"
    :theme="{ mode: alternate ? 'dark' : 'light', token: { primary: alternate ? '#185538' : '#554433' } }"
  >
    <cc-config-provider :theme="{ palette: 'clay' }">
      <cc-button type="primary" @click="switchTheme">Switch</cc-button>
      <cc-sender @send="sent = $event" />
      <cc-modal v-model:visible="open" title="Settings">Changed</cc-modal>
      <output>{{ sent }}</output>
    </cc-config-provider>
  </cc-config-provider>
</template>
