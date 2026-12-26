import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue(), vueJsx()],
  resolve: {
    alias: {
      '@vaebe/ccui-ai': fileURLToPath(new URL('../ai/ui/index.ts', import.meta.url)),
      '@vaebe/ccui': fileURLToPath(new URL('../ccui/ui/vue-ccui.ts', import.meta.url)),
      '@ccui': fileURLToPath(new URL('../ccui/ui', import.meta.url)),
    },
  },
})
