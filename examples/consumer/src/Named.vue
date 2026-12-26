<script setup lang="ts">
import { ref } from 'vue'
import { Button, Modal } from '@vaebe/ccui'
import '@vaebe/ccui/style.css'

const open = ref(false)
</script>

<template>
  <Button type="primary" @click="open = true">named</Button>
  <Modal v-model:visible="open" title="CCUI">Opened via named</Modal>
</template>
