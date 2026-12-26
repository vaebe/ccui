<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { CcButton, useConfig } from '@vaebe/ccui/ui/vue-ccui'
import { useCopy } from './useCopy'
import runtime from './runtime.html?raw'

const config = useConfig()
const labels = { primary: '主色', onPrimary: '主色上的文字', text: '正文', bg: '背景' }
const colors = ref<Record<string, string>>({})
const token = ref<Record<string, string>>({})
const theme = computed(() => ({ palette: config.theme?.palette, mode: config.theme?.mode, token: token.value }))

function resetTheme() {
  token.value = {}
  const style = getComputedStyle(document.documentElement)
  for (const key of Object.keys(labels)) {
    const name = key.replace(/[A-Z]/g, (letter) => '-' + letter.toLowerCase())
    colors.value[key] = style.getPropertyValue('--ccui-' + name).trim()
  }
}
watch(() => [config.theme?.palette, config.theme?.mode], resetTheme, { flush: 'post', immediate: true })

const initial = `<cc-button type="primary" @click="count++">
  {{ count ? '已发送 ' + count + ' 条消息' : '开始对话' }}
</cc-button>`
const template = ref(initial)
const runId = ref(0)
const { copy, status, manual } = useCopy()
function run() {
  error.value = ''
  status.value = ''
  manual.value = ''
  runId.value++
}

function restore() {
  template.value = initial
  run()
}

function copyExample() {
  const source = `<script setup>
import { ref } from 'vue'
import { CcConfigProvider, CcButton, CcInput, CcTag, CcSwitch } from '@vaebe/ccui'
import '@vaebe/ccui/style.css'

const count = ref(0)
const theme = ${JSON.stringify(theme.value, null, 2)}
${'</' + 'script>'}

<template>
  <cc-config-provider :theme="theme">
    ${template.value.split('\n').join('\n    ')}
  </cc-config-provider>
</template>`
  copy(source, '示例')
}
const frame = ref<HTMLIFrameElement>()
const error = ref('')
function updatePreview() {
  const payload = JSON.stringify({ template: template.value, theme: theme.value })
  frame.value?.contentWindow?.postMessage(JSON.parse(payload), '*')
}
watch(theme, updatePreview, { deep: true })
function receive(event: MessageEvent) {
  if (event.source === frame.value?.contentWindow && typeof event.data?.error === 'string') {
    error.value = event.data.error
  }
}
onMounted(() => window.addEventListener('message', receive))
onUnmounted(() => window.removeEventListener('message', receive))
</script>

<template>
  <div class="tools">
    <header><strong>主题编辑</strong><CcButton size="sm" @click="resetTheme">重置主题</CcButton></header>
    <div class="colors">
      <label v-for="(label, key) in labels" :key="key">
        <input
          type="color"
          :aria-label="label"
          v-model="colors[key]"
          @input="token[key] = ($event.target as HTMLInputElement).value"
        />
        <span
          >{{ label }}<small>{{ colors[key] }}</small></span
        >
      </label>
    </div>
    <header>
      <strong>Vue 模板</strong>
      <CcButton size="sm" @click="restore">还原示例</CcButton>
    </header>
    <textarea
      v-model="template"
      aria-label="Vue 模板"
      spellcheck="false"
      rows="6"
      @keydown.ctrl.enter.prevent="run"
      @keydown.meta.enter.prevent="run"
    />
    <div class="actions">
      <CcButton @click="copyExample">复制示例</CcButton>
      <CcButton type="primary" :auto-insert-space="false" @click="run">运行</CcButton>
    </div>
    <textarea
      v-if="manual"
      readonly
      aria-label="示例代码"
      :value="manual"
      @focus="($event.target as HTMLTextAreaElement).select()"
    />
    <header>
      <strong>运行结果</strong><span role="status">{{ status }}</span>
    </header>
    <iframe :key="runId" ref="frame" title="运行结果" sandbox="allow-scripts" :srcdoc="runtime" @load="updatePreview" />
    <div v-if="error" role="alert">{{ error }}</div>
  </div>
</template>

<style scoped>
.tools {
  display: grid;
  gap: 14px;
  grid-template-columns: minmax(0, 1fr);
}
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.colors {
  display: grid;
  gap: 8px;
  grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr));
}
label {
  display: flex;
  align-items: center;
  gap: 8px;
  border-radius: 8px;
  background: var(--ccui-surface);
  padding: 10px;
  font-size: 13px;
  cursor: pointer;
}
small {
  display: block;
  color: var(--ccui-text-secondary);
  font: 12px var(--vp-font-family-mono);
}
input {
  width: 36px;
  height: 36px;
  background: transparent;
  cursor: pointer;
}
.actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
textarea {
  width: 100%;
  resize: vertical;
  border: 1px solid var(--ccui-border);
  border-radius: 8px;
  padding: 14px;
  font: 14px/1.7 var(--vp-font-family-mono);
  color: var(--ccui-text);
  background: var(--ccui-input);
}
textarea:focus,
input:focus-visible {
  outline: 2px solid var(--ccui-focus);
  outline-offset: 2px;
}
iframe {
  width: 100%;
  border-radius: 12px;
  border: 1px solid var(--ccui-border);
}
[role='alert'] {
  color: var(--ccui-error);
  overflow-wrap: anywhere;
}
</style>
