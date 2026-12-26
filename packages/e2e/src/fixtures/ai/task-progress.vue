<script setup lang="ts">
import { ref } from 'vue'
import { CcTaskProgress, type TaskStopEvent } from '@vaebe/ccui-ai'
const requested = ref<TaskStopEvent[]>([])
const stopped = ref(false)
const done = ref(false)
const otherStopped = ref(false)
</script>
<template>
  <cc-task-progress
    call-id="A"
    :status="stopped ? 'stopped' : 'running'"
    :percent="30"
    result="已读取第一页"
    @stop="requested.push($event)"
  />
  <cc-task-progress
    call-id="B"
    :status="otherStopped ? 'stopped' : done ? 'success' : 'running'"
    :percent="done ? 100 : 60"
    @stop="requested.push($event)"
  />
  <p v-for="item in requested" :key="item.callId">{{ item.callId }} {{ item.action }}</p>
  <button :disabled="!requested.some((item) => item.callId === 'A')" @click="stopped = true">确认 A 已停止</button>
  <button :disabled="!requested.some((item) => item.callId === 'B') || done" @click="otherStopped = true">
    确认 B 已停止</button
  ><button :disabled="otherStopped" @click="done = true">完成 B</button>
</template>
