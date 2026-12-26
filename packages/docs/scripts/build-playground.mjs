// One self-contained runtime for the opaque-origin iframe, separate from VitePress.
import { fileURLToPath } from 'node:url'
import { writeFile } from 'node:fs/promises'
import { build } from 'vite'
import vueJsx from '@vitejs/plugin-vue-jsx'

const tools = new URL('../.vitepress/theme/tools/', import.meta.url)
const result = await build({
  configFile: false,
  publicDir: false,
  plugins: [vueJsx()],
  resolve: {
    alias: [
      {
        find: /^vue$/,
        replacement: fileURLToPath(import.meta.resolve('vue/dist/vue.esm-bundler.js')),
      },
    ],
  },
  define: {
    'process.env.NODE_ENV': '"production"',
    __VUE_OPTIONS_API__: true,
    __VUE_PROD_DEVTOOLS__: false,
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false,
  },
  build: {
    write: false,
    lib: { entry: fileURLToPath(new URL('runtime.ts', tools)), name: 'Playground', formats: ['iife'] },
  },
})
const output = (Array.isArray(result) ? result[0] : result).output
const js = output.find((item) => item.type === 'chunk').code
const css = output.find((item) => item.fileName.endsWith('.css')).source
await writeFile(
  new URL('runtime.html', tools),
  `<!DOCTYPE html>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; form-action 'none'; base-uri 'none'">
<style>body{margin:0;}#preview > div{min-height:100vh;box-sizing:border-box;padding:20px;font:14px/1.6 system-ui;color:var(--ccui-text);background:var(--ccui-bg)}${css}</style>
<div id="preview"></div>
<script>${js.replaceAll(/<\/script/gi, '<\\/script')}</script>`,
)
