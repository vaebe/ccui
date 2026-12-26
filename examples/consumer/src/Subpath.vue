<script setup lang="ts">
import { ref } from 'vue'
import { Button } from '@vaebe/ccui/button'
import '@vaebe/ccui/button/style.css'
import { Modal } from '@vaebe/ccui/modal'
import '@vaebe/ccui/modal/style.css'

const open = ref(false)
</script>

<template>
  <Button type="primary" @click="open = true">subpath</Button>
  <Modal v-model:visible="open" title="CCUI">Opened via subpath</Modal>
</template>
