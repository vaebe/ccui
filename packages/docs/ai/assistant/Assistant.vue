<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { ChevronDown, FileText, FileAdd, List, Refresh, Globe } from '@vaebe/ccui-icons'
import { CcSelect, CcConfigProvider, enUS, jaJP, koKR, zhCN } from '@vaebe/ccui'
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
const saved = { zh: '已保存', en: 'Saved', ja: '保存済み', ko: '저장됨' }
const draft = ref('')
const files = ref<File[]>([])
const initial = '请整理周会纪要，列出负责人和交付日期。'
const message = ref(initial)
const expanded = ref(false)
const planVisible = ref(false)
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
  planVisible.value = false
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
</script>
<template>
  <cc-config-provider :locale="locales[language]">
    <section aria-label="会议助手" class="meeting">
      <header>
        <div class="setting">
          <Globe :size="15" aria-hidden="true" />
          <cc-select
            v-model="language"
            aria-label="界面语言"
            size="sm"
            variant="borderless"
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
            variant="borderless"
            :options="[
              { value: 'success', label: '成功' },
              { value: 'failed', label: '失败' },
            ]"
          />
        </div>
        <button class="quiet reset" type="button" title="重新演示" aria-label="重新演示" @click="reset">
          <Refresh :size="16" />
        </button>
      </header>
      <cc-bubble role="user" :content="message" />
      <cc-bubble>
        <template #header><cc-thinking :generating="generating" summary="提取决定和负责人。" /></template>
        <template v-if="!generating">
          <div>下周一开放试用。<strong>小朱</strong>负责周四复查问题，<strong>小林</strong>负责周五汇总试用反馈。</div>
          <cc-markdown v-if="expanded" :content="minutes" :ui="{ table: 'schedule' }" />
        </template>
        <template #footer>
          <div v-if="!generating" class="tools">
            <button type="button" class="quiet" :aria-expanded="expanded" @click="expanded = !expanded">
              <FileText :size="15" />{{ expanded ? '收起纪要' : '展开完整纪要' }}<ChevronDown :size="13" />
            </button>
            <button type="button" class="quiet" :aria-expanded="planVisible" @click="planVisible = !planVisible">
              <List :size="15" />任务计划<ChevronDown :size="13" />
            </button>
            <button
              v-if="!calls.some((call) => call.title === '清单.md')"
              class="quiet"
              type="button"
              @click="createCall('清单.md')"
            >
              <FileAdd :size="15" />并行保存清单
            </button>
          </div>
        </template>
      </cc-bubble>
      <template v-if="!generating">
        <div v-for="call in calls" :key="call.callId" class="run">
          <cc-task-plan v-if="planVisible" :call-id="call.callId" :steps="['提取会议决定', '写入 ' + call.title]" />
          <cc-tool-result
            v-if="call.status === 'success' || call.status === 'failed' || call.status === 'stopped'"
            class="outcome"
            :call-id="call.callId"
            operation="保存"
            :target="call.title"
            :status="call.status"
            :labels="{ success: saved[language] }"
            :retryable="!call.retries"
            @retry="retry"
          >
            <button
              v-if="call.status === 'success'"
              class="file"
              type="button"
              :aria-expanded="!!call.opened"
              @click="call.opened = !call.opened"
            >
              <FileText :size="15" />{{ call.title }}
            </button>
            <span v-else>{{ call.title }} · {{ call.result }}</span>
          </cc-tool-result>
          <cc-tool-call
            v-else
            :class="{ prompt: call.status === 'approval' }"
            :call-id="call.callId"
            operation="保存"
            :target="call.title"
            :status="call.status === 'rejected' ? 'cancelled' : call.status"
          >
            <template #approval="invocation"><cc-approval v-bind="invocation" @decide="decide" /></template>
            <template #progress
              ><cc-task-progress
                :call-id="call.callId"
                :percent="call.percent"
                status="running"
                result="已生成草稿"
                @stop="stop"
            /></template>
          </cc-tool-call>
          <div v-if="call.opened" class="preview">
            <cc-markdown v-if="call.title === '摘要.md'" :content="minutes" :ui="{ table: 'schedule' }" />
            <ul v-else>
              <li>小朱负责问题复查，周四前完成。</li>
              <li>小林负责试用反馈，周五前提交。</li>
            </ul>
          </div>
        </div>
        <details v-if="history.length" class="history">
          <summary>执行记录（{{ history.length }}）<ChevronDown :size="13" /></summary>
          <cc-execution-timeline :entries="history" />
          <template v-for="call in calls" :key="call.callId">
            <small v-if="call.stops">{{ call.title }} · 停止请求 {{ call.stops }} 次</small>
            <small v-if="call.retries">{{ call.title }} · 重试请求 {{ call.retries }} 次</small>
          </template>
        </details>
      </template>
      <cc-sender
        v-model="draft"
        v-model:files="files"
        :disabled="generating || calls.some((call) => call.status === 'running')"
        :suggestions="[{ trigger: '/', label: '摘要' }]"
        :ui="{ root: 'composer' }"
        @send="send"
      >
        <template #toolbar><small>输入 / 选择指令</small></template>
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
  container-type: inline-size;
  margin-block: 24px;
  line-height: 1.6;
}
.meeting > header,
.tools,
.setting,
.quiet {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  color: var(--ccui-text-secondary);
  font-size: var(--ccui-font-sm);
}
.meeting > header {
  gap: 8px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--ccui-border-subtle);
}
.setting:first-child {
  margin-inline-end: auto;
}
.setting .ccui-select {
  width: 104px;
}
.setting + .setting .ccui-select {
  width: 76px;
}
.tools {
  gap: 4px;
  margin-inline-start: -8px;
}
.quiet {
  border-radius: var(--ccui-radius-control);
  min-height: 30px;
  padding-inline: 8px;
  cursor: pointer;
  font-weight: 500;
}
.quiet:hover,
.quiet[aria-expanded='true'] {
  color: var(--ccui-text);
  background: var(--ccui-hover);
}
.quiet[aria-expanded='true'] :last-child {
  rotate: 180deg;
}
.quiet:focus-visible {
  outline: 2px solid var(--ccui-focus);
}
.meeting :deep(.ccui-thinking) {
  margin: 0;
  font-size: var(--ccui-font-sm);
}
.meeting :deep(.ccui-thinking > summary) {
  display: flex;
  align-items: center;
  gap: 8px;
}
.meeting :deep(.ccui-thinking > summary::after) {
  content: '';
  width: 5px;
  height: 5px;
  border-inline-end: 1px solid currentColor;
  border-bottom: 1px solid currentColor;
  rotate: 45deg;
  margin-bottom: 3px;
}
.meeting :deep(.ccui-thinking[open] > summary::after) {
  rotate: 225deg;
  margin-bottom: -3px;
}
.meeting :deep(.ccui-bubble[data-role='assistant'] .ccui-bubble__body) {
  gap: 6px;
}
.run {
  gap: 10px;
}
.run :deep(.ccui-tool-call) {
  background: transparent;
  border: 1px solid var(--ccui-border);
  border-radius: 14px;
  padding: 12px 16px;
}
.run :deep(.prompt > header) {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 2px 6px;
}
.run :deep(.prompt .ccui-tool-call__status) {
  grid-column: 1 / -1;
  margin-inline-start: 0;
}
@container (min-width: 380px) {
  .run :deep(.prompt) {
    grid-template-columns: minmax(0, 1fr) 152px;
    align-items: center;
  }
}
.run :deep(.outcome) {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  font-size: var(--ccui-font);
}
.run :deep(.outcome .ccui-tool-result__content) {
  min-width: 0;
  white-space: normal;
}
.run :deep(.outcome .ccui-tool-result__status) {
  font-weight: 500;
}
.run :deep(.outcome[data-status='success'] .ccui-tool-result__status) {
  color: var(--ccui-text-secondary);
}
.file {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 28px;
  color: light-dark(#175fbf, #8bbcff);
  font-weight: 500;
  cursor: pointer;
}
.file:hover,
.file[aria-expanded='true'] {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.file:focus-visible {
  outline: 2px solid var(--ccui-focus);
  border-radius: 4px;
}
.preview {
  border-inline-start: 2px solid var(--ccui-border);
  padding-inline-start: 14px;
  min-width: 0;
}
.meeting .history {
  margin: -8px 0 0;
  color: var(--ccui-text-secondary);
  font-size: var(--ccui-font-sm);
}
.meeting .history > summary {
  display: flex;
  align-items: center;
  gap: 2px;
  margin: 0;
  min-height: 28px;
  cursor: pointer;
  width: fit-content;
}
.history[open] > summary :last-child {
  rotate: 180deg;
}
.history small {
  display: block;
}
.meeting :deep(.composer) {
  box-shadow: 0 2px 12px rgb(0 0 0 / 5%);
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
