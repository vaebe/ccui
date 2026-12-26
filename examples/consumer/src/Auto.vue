<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <cc-button type="primary" @click="open = true">auto</cc-button>
  <cc-modal v-model:visible="open" title="CCUI">Opened via auto</cc-modal>
</template>
