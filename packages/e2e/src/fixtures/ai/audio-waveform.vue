<script setup lang="ts">
import { ref } from 'vue'
import { CcAudioWaveform } from '@vaebe/ccui-ai'
const samples = ref<number[]>([])
</script>
<template>
  <cc-audio-waveform :samples="samples" :ui="{ bar: 'sample' }" />
  <button @click="samples = [0, -0.5, 2]">录音</button>
  <button @click="samples = []">清除</button>
</template>
