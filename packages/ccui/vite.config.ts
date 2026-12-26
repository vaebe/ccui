import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { defineConfig } from 'vite-plus'

export default defineConfig({
  plugins: [vue(), vueJsx({ tsTransform: 'built-in' })],
  test: {
    // 从仓库根目录运行时，让两种导入共用当前 Vitest 运行器，避免 pnpm 加载两份实例。
    alias: { 'vite-plus/test': 'vitest' },
    globals: true,
    environment: 'jsdom',
  },
})
