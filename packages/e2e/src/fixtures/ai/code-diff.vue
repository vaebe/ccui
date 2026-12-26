<script setup lang="ts">
import { ref } from 'vue'
import { CcCodeDiff } from '@vaebe/ccui-ai'
const diff = ref('-草稿')
</script>
<template>
  <cc-code-diff call-id="A" :diff="diff" />
  <button @click="diff = '-草稿\n+定稿'">更新差异</button>
</template>
