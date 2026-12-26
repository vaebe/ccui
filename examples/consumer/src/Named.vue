<script setup lang="ts">
import { ref } from 'vue'
import { CcButton, CcModal } from '@vaebe/ccui'
import '@vaebe/ccui/style.css'

const open = ref(false)
</script>

<template>
  <cc-button type="primary" @click="open = true">named</cc-button>
  <cc-modal v-model:visible="open" title="CCUI">Opened via named</cc-modal>
</template>
