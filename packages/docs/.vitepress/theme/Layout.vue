<script setup lang="ts">
import { onMounted, ref, watchEffect } from 'vue'
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { CcConfigProvider } from '@vaebe/ccui/ui/vue-ccui'
import { Palette } from '@vaebe/ccui-icons'

const { isDark } = useData()
// Match the pre-rendered attributes until hydration has finished.
const mode = ref<'light' | 'dark'>('light')
const palette = ref<'graphite' | 'clay'>('graphite')
const storageKey = 'ccui-docs-palette'

onMounted(() => {
  const root = document.documentElement
  root.classList.add('ccui-theme')
  try {
    if (localStorage.getItem(storageKey) === 'clay') palette.value = 'clay'
  } catch {
    // Private browsing can disable storage.
  }
  watchEffect(() => {
    mode.value = isDark.value ? 'dark' : 'light'
    root.dataset.mode = mode.value
    root.dataset.palette = palette.value
  })
})

function togglePalette() {
  palette.value = palette.value === 'clay' ? 'graphite' : 'clay'
  try {
    localStorage.setItem(storageKey, palette.value)
  } catch {
    // Keep the choice for this session.
  }
}
</script>

<template>
  <CcConfigProvider :theme="{ palette, mode }">
    <DefaultTheme.Layout>
      <template #nav-bar-content-after>
        <button
          type="button"
          class="palette"
          role="switch"
          aria-label="暖灰陶土"
          :aria-checked="palette === 'clay'"
          :title="palette === 'clay' ? '切换至中性石墨' : '切换至暖灰陶土'"
          @click="togglePalette"
        >
          <Palette :size="18" />{{ palette === 'clay' ? '陶土' : '石墨' }}
        </button>
      </template>
    </DefaultTheme.Layout>
  </CcConfigProvider>
</template>

<style scoped>
.palette {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-inline-start: 12px;
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 13px;
  white-space: nowrap;
  color: var(--ccui-primary);
  background: var(--ccui-surface);
}
.palette:hover {
  background: var(--ccui-hover);
}
</style>
