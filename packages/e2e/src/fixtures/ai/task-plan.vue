<script setup lang="ts">
import { ref } from 'vue'
import { CcTaskPlan } from '@vaebe/ccui-ai'
const steps = ref(['读取记录', '撰写摘要'])
</script>
<template>
  <cc-task-plan call-id="A" :steps="steps" />
  <button @click="steps = ['提取标题', '保存摘要']">调整计划</button>
</template>
