<script setup lang="ts">
import { computed, ref } from 'vue'
import * as icons from '../../../../icons/src/generated'
import { useCopy } from './useCopy'

const { copy, status, manual } = useCopy()
const query = ref('')
const normalize = (name: string) => name.toLowerCase().replace(/[\s_-]/g, '')
const entries = Object.entries(icons).sort(([a], [b]) => a.localeCompare(b, 'en'))
const results = computed(() => entries.filter(([name]) => normalize(name).includes(normalize(query.value))))

function copyIcon(name: string) {
  const source = `<script setup>
import { ${name} } from '@vaebe/ccui-icons'
${'</' + 'script>'}

<template>
  <${name} :size="24" />
</template>`
  copy(source, name)
}
</script>

<template>
  <div class="gallery">
    <header>
      <label>
        <icons.Search :size="18" />
        <input v-model="query" type="search" aria-label="搜索图标" placeholder="搜索图标，如 FileText" />
        <span>{{ results.length }} / {{ entries.length }}</span>
      </label>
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
        v-for="[name, icon] in results"
        :key="name"
        type="button"
        :aria-label="'复制图标 ' + name"
        @click="copyIcon(name)"
      >
        <component :is="icon" :size="24" />
        <span>{{ name }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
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
  height: 18px;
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
