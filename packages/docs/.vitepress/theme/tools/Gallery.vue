<script setup lang="ts">
import { computed, ref } from 'vue'
import * as icons from '../../../../icons/src/generated'
import { useCopy } from './useCopy'

const props = defineProps<{ named?: boolean }>()
const filter = ref('全部')
const groups = ['全部', '对话', '文件', '常用操作', '实心']
const names: Record<string, string> = {
  对话: 'Chat ChatAdd ChatSearch ChatDelete Bot Model Brain Mention Mic Sparkles Memory Prompt Context Reply Forward Quote Branch',
  文件: 'File FileText FileTable FileCode FilePdf FileVideo FileImage Folder FolderOpen Paperclip Inbox Archive',
  常用操作: 'Add Remove Close Check Copy Cut Paste Delete Edit Search Retry Refresh Save Share Link Star Bookmark ThumbsUp ThumbsDown',
}
const aliases: Record<string, string> = {
  Search: '搜索查找',
  Copy: '复制',
  FileText: '文档文本文件',
  Bot: '机器人助手',
  Chat: '聊天对话',
  Sparkles: '生成摘要',
  Bookmark: '书签收藏',
  Star: '星标收藏',
  ThumbsUp: '点赞',
  Mic: '麦克风语音',
  Paperclip: '附件',
  ArrowUp: '发送向上',
  Close: '关闭',
  Check: '确认勾选',
}
const { copy, status, manual } = useCopy()
const query = ref('')
const expanded = ref(false)
const normalize = (name: string) => name.toLowerCase().replace(/[\s_-]/g, '')
const entries = Object.entries(icons).sort(([a], [b]) => a.localeCompare(b, 'en'))
const results = computed(() => {
  const key = normalize(query.value)
  return entries.filter(([name]) => {
    const group = filter.value
    if (group === '实心' ? !name.endsWith('Filled') : group !== '全部' && !names[group].split(' ').includes(name))
      return false
    return normalize(name + (aliases[name.replace(/Filled$/, '')] ?? '')).includes(key)
  })
})

const compact = computed(() => props.named && !query.value && filter.value === '全部')
const visible = computed(() => (compact.value && !expanded.value ? results.value.slice(0, 12) : results.value))

function copyIcon(name: string) {
  const source = props.named
    ? `<script setup>
import { CcIcon } from '@vaebe/ccui'
${'</' + 'script>'}

<template>
  <CcIcon name="${name}" :size="20" />
</template>`
    : `<script setup>
import { ${name} } from '@vaebe/ccui-icons'
${'</' + 'script>'}

<template>
  <${name} :size="24" />
</template>`
  copy(source, name)
}
</script>

<template>
  <div class="gallery vp-raw">
    <header>
      <label>
        <icons.Search :size="18" />
        <input v-model="query" type="search" aria-label="搜索图标" placeholder="搜索图标，如 书签 或 FileText" />
        <span>{{ results.length }} / {{ entries.length }}</span>
      </label>
      <div class="filters">
        <button v-for="item in groups" :key="item" type="button" :aria-pressed="filter === item" @click="filter = item">
          {{ item }}
        </button>
      </div>
      <span role="status">{{ status }}</span>
      <textarea
        v-if="manual"
        readonly
        aria-label="图标代码"
        :value="manual"
        @focus="($event.target as HTMLTextAreaElement).select()"
      />
    </header>
    <p v-if="!results.length">没有匹配的图标</p>
    <div class="tiles">
      <button
        v-for="[name, icon] in visible"
        :key="name"
        type="button"
        :aria-label="'复制图标 ' + name"
        @click="copyIcon(name)"
      >
        <cc-icon v-if="named" :name="name" :size="24" />
        <component v-else :is="icon" :size="24" />
        <span>{{ name }}</span>
      </button>
    </div>
    <button v-if="compact" type="button" class="more" :aria-expanded="expanded" @click="expanded = !expanded">
      {{ expanded ? '收起图标' : '查看全部 ' + entries.length + ' 个图标' }}
    </button>
  </div>
</template>

<style scoped>
.more {
  margin: 12px auto 0;
  padding: 6px 14px;
  font-size: 13px;
  color: var(--ccui-text-secondary);
}
[role='status']:empty {
  display: none;
}
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 12px;
}
.filters button {
  padding: 5px 10px;
  font-size: 13px;
  line-height: 20px;
  border: 0;
  color: var(--ccui-text-secondary);
}
.filters button[aria-pressed='true'] {
  background: var(--ccui-selected);
  color: var(--ccui-text);
  font-weight: 600;
}
.tiles button {
  background: var(--ccui-input);
  border-color: var(--ccui-border-subtle);
  justify-content: center;
  min-height: 94px;
}
.tiles button:hover {
  border-color: var(--ccui-border);
  background: var(--ccui-hover);
}
header {
  position: sticky;
  top: calc(var(--vp-nav-height) + 48px);
  z-index: 1;
  padding-block: 12px;
  background: var(--ccui-bg);
}
label,
button {
  display: flex;
  align-items: center;
  gap: 8px;
  border-radius: 8px;
  padding: 10px 12px;
  border: 1px solid var(--ccui-border);
}
input {
  flex: 1;
  min-width: 0;
  outline: none;
}
label:focus-within,
button:focus-visible {
  outline: 2px solid var(--ccui-focus);
  outline-offset: 2px;
}
span {
  color: var(--ccui-text-secondary);
  font: 12px/18px var(--vp-font-family-mono);
}
[role='status'] {
  display: block;
  min-height: 18px;
  margin-top: 6px;
}
textarea {
  width: 100%;
}
.tiles {
  display: grid;
  gap: 8px;
  grid-template-columns: repeat(auto-fill, minmax(min(132px, 100%), 1fr));
}
button {
  flex-direction: column;
  padding: 16px 4px;
  scroll-margin-top: 230px;
}
button:hover {
  background: var(--ccui-hover);
}
button span {
  overflow-wrap: anywhere;
  max-width: 100%;
}
</style>
