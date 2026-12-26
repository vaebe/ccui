<script setup lang="ts">
import { ref } from 'vue'
import { CcButton } from '@vaebe/ccui/button'
import '@vaebe/ccui/button/style.css'
import { CcModal } from '@vaebe/ccui/modal'
import '@vaebe/ccui/modal/style.css'

const open = ref(false)
</script>

<template>
  <cc-button type="primary" @click="open = true">subpath</cc-button>
  <cc-modal v-model:visible="open" title="CCUI">Opened via subpath</cc-modal>
</template>
