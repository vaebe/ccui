import vue from '@vitejs/plugin-vue'
import Components from 'unplugin-vue-components/vite'
import { defineConfig } from 'vite'
import { Vue3CCUIResolver } from '@vaebe/unplugin-vue-components-ccui'

export default defineConfig({
  plugins: [
    vue(),
    Components({
      include: /Auto\.vue(\?.*)?$/,
      dirs: [],
      dts: 'components.d.ts',
      resolvers: [Vue3CCUIResolver({ importStyle: 'css' })],
    }),
  ],
})
