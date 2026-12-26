import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { defineConfig } from 'vite-plus'
import entries from './ui/entries.json'

export default defineConfig({
  plugins: [vue(), vueJsx({ tsTransform: 'built-in' })],
  test: {
    alias: {
      'vite-plus/test': 'vitest',
      '@vaebe/ccui-ai': fileURLToPath(new URL('./ui/index.ts', import.meta.url)),
      '@vaebe/ccui': fileURLToPath(new URL('../ccui/ui/vue-ccui.ts', import.meta.url)),
    },
    globals: true,
    environment: 'jsdom',
  },
  build: {
    lib: {
      entry: {
        index: 'ui/index.ts',
        ...Object.fromEntries(entries.map(({ dir }) => [dir + '/index', 'ui/' + dir + '/index.ts'])),
      },
      formats: ['es'],
      cssFileName: 'style',
    },
    rollupOptions: {
      external: [
        'mermaid',
        'katex',
        '@incremark/core',
        'highlight.js/lib/common',
        /^vue$/,
        /^@vaebe\/ccui(?:-icons)?(?:\/|$)/,
      ],
    },
  },
})
