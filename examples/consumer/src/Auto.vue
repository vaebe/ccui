<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <c-button type="primary" @click="open = true">auto</c-button>
  <c-modal v-model:visible="open" title="CCUI">Opened via auto</c-modal>
</template>
