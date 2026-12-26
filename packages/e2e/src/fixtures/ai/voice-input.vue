<script setup lang="ts">
import { ref } from 'vue'
import { CcVoiceInput } from '@vaebe/ccui-ai'
const recording = ref(false)
const pending = ref(false)
</script>
<template>
  <cc-voice-input :recording="recording" :disabled="pending" @start="pending = true" @stop="recording = false" />
  <button
    v-if="pending"
    @click="
      recording = true
      pending = false
    "
  >
    允许
  </button>
</template>
