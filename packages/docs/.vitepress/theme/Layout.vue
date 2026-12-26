<script setup lang="ts">
import { onMounted, ref, watchEffect } from 'vue'
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { ConfigProvider } from '@vaebe/ccui/ui/vue-ccui'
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
  <ConfigProvider :theme="{ palette, mode }">
    <DefaultTheme.Layout>
      <template #nav-bar-content-after>
        <c-button
          type="text"
          size="sm"
          class="palette"
          role="switch"
          aria-label="暖灰陶土"
          :aria-checked="palette === 'clay'"
          :title="palette === 'clay' ? '切换至中性石墨' : '切换至暖灰陶土'"
          @click="togglePalette"
        >
          <template #icon><Palette :size="18" /></template>
          {{ palette === 'clay' ? '陶土' : '石墨' }}
        </c-button>
      </template>
    </DefaultTheme.Layout>
  </ConfigProvider>
</template>

<style scoped>
.palette {
  margin-inline-start: 12px;
}
</style>
