<script setup lang="ts">
import { ref } from 'vue'
import { CcVoiceInput } from '@vaebe/ccui-ai'
const recording = ref(false)
const pending = ref(false)
function allowRecording() {
  recording.value = true
  pending.value = false
}
</script>
<template>
  <cc-voice-input :recording="recording" :disabled="pending" @start="pending = true" @stop="recording = false" />
  <button v-if="pending" @click="allowRecording">允许</button>
</template>
