import { fileURLToPath } from 'node:url'
import { mergeConfig } from 'vite'
import config from './vite.config'

// Only the workspace shortcut needs aliases. The standalone test copies vite.config.ts alone.
const ccuiBuild = fileURLToPath(new URL('../../packages/ccui/build', import.meta.url))

export default mergeConfig(config, {
  resolve: {
    alias: [
      // 资产路径（style.css / scss / theme 等）保持字面，order 必须在 subpath 前匹配
      { find: /^@vaebe\/ccui\/(.+\.(css|scss))$/, replacement: `${ccuiBuild}/$1` },
      // 主入口
      { find: /^@vaebe\/ccui$/, replacement: `${ccuiBuild}/vue-ccui.es.js` },
      // 单组件 subpath → 显式指向 ESM 入口（已发布场景下走主 package.json exports map）
      { find: /^@vaebe\/ccui\/([^/]+)$/, replacement: `${ccuiBuild}/$1/index.es.js` },
    ],
  },
})
