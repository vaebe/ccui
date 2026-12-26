<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { CcButton, CcSelect, CcConfigProvider, enUS, jaJP, koKR, zhCN } from '@vaebe/ccui'
import {
  CcBubble,
  CcMarkdown,
  CcSender,
  CcThinking,
  CcApproval,
  CcExecutionTimeline,
  CcToolCall,
  CcToolResult,
  CcTaskProgress,
  CcTaskPlan,
  type ApprovalDecision,
  type ExecutionEntry,
  type TaskStopEvent,
  type ToolInvocation,
  type ToolCallStatus,
} from '@vaebe/ccui-ai'

interface Call {
  callId: string
  title: string
  status: 'approval' | ExecutionEntry['status']
  percent: number
  timer?: number
  result?: string
  stops: number
  retries: number
  opened?: boolean
}
const calls = ref<Call[]>([])
const history = computed<ExecutionEntry[]>(() =>
  calls.value.flatMap(({ callId, title, status, result }) =>
    status === 'approval' ? [] : [{ callId, title, status, result }],
  ),
)
let sequence = 0
function createCall(title: string) {
  calls.value.push({ callId: String(++sequence), title, status: 'approval', percent: 0, stops: 0, retries: 0 })
}
const locales = { zh: zhCN, en: enUS, ja: jaJP, ko: koKR }
const language = ref<keyof typeof locales>('zh')
const draft = ref('')
const files = ref<File[]>([])
const initial = '请整理周会纪要，列出负责人和交付日期。'
const message = ref(initial)
const expanded = ref(false)
const generating = ref(false)
let replyTimer: number
function send(text: string, attachments: File[]) {
  reset()
  message.value = [text, ...attachments.map((file) => '附件 · ' + file.name)].filter(Boolean).join('\n')
  draft.value = ''
  files.value = []
  generating.value = true
  replyTimer = window.setTimeout(() => {
    generating.value = false
  }, 900)
}
const minutes = `**试用计划**

本周先完成邀请名单和示例数据。下周一开放团队试用，每天汇总阻塞问题，周五根据反馈决定是否扩大范围。

| 任务 | 负责人 | 交付日期 | 跟踪编号 |
| --- | --- | --- | --- |
| 试用反馈 | 小林 | 周五 | WORKSPACE-PILOT-FEEDBACK-001 |
| 问题复查 | 小朱 | 周四 | WORKSPACE-PILOT-REVIEW-002 |

**会后复盘**

将反馈按影响范围分组，优先修复阻塞试用的问题。小林负责收集一线反馈，小朱在每天下午的例会上同步修复进展。

~~~json
{"project":"workspace-pilot","task":"collect-feedback","owner":"小林","deadline":"Friday"}
~~~`
function clearTimers() {
  window.clearTimeout(replyTimer)
  for (const call of calls.value) window.clearTimeout(call.timer)
}
onBeforeUnmount(clearTimers)
function reset() {
  clearTimers()
  generating.value = false
  outcome.value = 'success'
  message.value = initial
  expanded.value = false
  calls.value = []
  createCall('摘要.md')
}
createCall('摘要.md')

const outcome = ref<'success' | 'failed'>('success')
function getCall(id: string | number) {
  return calls.value.find((call) => call.callId === id)!
}
function decide(event: ApprovalDecision) {
  const call = getCall(event.callId)
  if (event.decision === 'reject') {
    call.status = 'rejected'
    return
  }
  call.status = 'running'
  const finish = outcome.value
  function tick() {
    call.percent += 20
    if (call.percent < 100) call.timer = window.setTimeout(tick, 1000)
    else {
      call.status = finish
      call.result = finish === 'failed' ? '写入失败，请检查目录权限。' : '已保存到项目文件夹。'
    }
  }
  call.timer = window.setTimeout(tick, 1000)
}
function stop(event: TaskStopEvent) {
  const call = getCall(event.callId)
  call.stops++
  window.clearTimeout(call.timer)
  call.timer = window.setTimeout(() => {
    call.status = 'stopped'
    call.result = '已保留草稿 · ' + call.percent + '%'
  }, 1200)
}
function retry(event: ToolInvocation) {
  const call = getCall(event.callId)
  call.retries++
  createCall(call.title)
}
function phase(status: Call['status']): ToolCallStatus {
  if (status === 'approval' || status === 'running') return status
  return status === 'rejected' ? 'cancelled' : 'finished'
}
</script>
<template>
  <cc-config-provider :locale="locales[language]">
    <section aria-label="会议助手" class="meeting">
      <header>
        <div class="setting">
          界面语言
          <cc-select
            v-model="language"
            aria-label="界面语言"
            size="sm"
            :options="[
              { value: 'zh', label: '简体中文' },
              { value: 'en', label: 'English' },
              { value: 'ja', label: '日本語' },
              { value: 'ko', label: '한국어' },
            ]"
          />
        </div>
        <div class="setting">
          模拟结果
          <cc-select
            v-model="outcome"
            aria-label="模拟结果"
            size="sm"
            :options="[
              { value: 'success', label: '成功' },
              { value: 'failed', label: '失败' },
            ]"
          />
        </div>
        <cc-button size="sm" @click="reset">重新演示</cc-button>
      </header>
      <cc-bubble role="user" :content="message" />
      <cc-bubble>
        <template #header><cc-thinking :generating="generating" summary="提取决定和负责人。" /></template>
        <template v-if="!generating">
          下周一开放试用，周五汇总反馈。纪要已整理好，等你确认后保存。
          <cc-markdown v-if="expanded" :content="minutes" :ui="{ table: 'schedule' }" />
        </template>
        <template #footer
          ><cc-button v-if="!generating" size="sm" @click="expanded = !expanded">{{
            expanded ? '收起纪要' : '展开完整纪要'
          }}</cc-button></template
        >
      </cc-bubble>
      <template v-if="!generating">
        <div v-for="call in calls" :key="call.callId" class="run">
          <cc-task-plan :call-id="call.callId" :steps="['提取会议决定', '写入 ' + call.title]" />
          <cc-tool-call :call-id="call.callId" operation="保存" :target="call.title" :status="phase(call.status)">
            <template #approval="invocation"><cc-approval v-bind="invocation" @decide="decide" /></template>
            <template #progress
              ><cc-task-progress
                :call-id="call.callId"
                :percent="call.percent"
                status="running"
                result="已生成草稿"
                @stop="stop"
            /></template>
            <template #result="invocation">
              <cc-tool-result
                v-if="call.status === 'success' || call.status === 'failed' || call.status === 'stopped'"
                v-bind="invocation"
                :status="call.status"
                :content="call.result"
                retryable
                openable
                @retry="retry"
                @open="call.opened = !call.opened"
              />
              <div v-if="call.opened">{{ call.title }} · 小林负责试用反馈，周五前提交。</div>
            </template>
          </cc-tool-call>
          <small v-if="call.stops">停止请求 {{ call.stops }} 次</small>
          <small v-if="call.retries">重试请求 {{ call.retries }} 次</small>
        </div>
        <cc-button v-if="!calls.some((call) => call.title === '清单.md')" size="sm" @click="createCall('清单.md')"
          >并行保存清单</cc-button
        >
        <cc-execution-timeline v-if="history.length" :entries="history" />
      </template>
      <cc-sender
        v-model="draft"
        v-model:files="files"
        :disabled="generating || calls.some((call) => call.status === 'running')"
        :suggestions="[{ trigger: '/', label: '摘要' }]"
        :ui="{ root: 'composer' }"
        @send="send"
      >
        <template #toolbar><small>发送新一轮 · /摘要</small></template>
      </cc-sender>
    </section>
  </cc-config-provider>
</template>
<style scoped>
.meeting,
.run {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
  font-size: var(--ccui-font);
  color: var(--ccui-text);
}
.meeting {
  padding: 16px;
  border: 1px solid var(--ccui-border);
  border-radius: 16px;
}
.meeting > header {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: space-between;
}
.setting {
  display: flex;
  gap: 8px;
  align-items: center;
}
.setting .ccui-select {
  width: 120px;
}
.run {
  border-top: 1px solid var(--ccui-border);
  padding-top: 12px;
  gap: 8px;
}
.meeting :deep(.schedule) {
  white-space: nowrap;
}
.meeting :deep(.schedule table) {
  display: table;
  width: max-content;
  margin: 0;
}
small {
  color: var(--ccui-text-secondary);
}
</style>
