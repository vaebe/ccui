/// <reference types="vite/client" />
import type { EnhanceAppContext } from 'vitepress'
import DemoPreview, { useComponents } from '@vitepress-code-preview/container'
import DefaultTheme from 'vitepress/theme'
import ccui from '@vaebe/ccui/ui/vue-ccui'
import Layout from './Layout.vue'
import IconShowcase from './components/IconShowcase.vue'
import './styles/index.css'
// 暗色主题：从 workspace 源码 (@vaebe/ccui-theme) 引入，规则用 `.dark`
// 选择器作用域，与 VitePress 默认 html.dark 切换约定一致；替代了之前从
// unpkg 拉的远程 CSS（无 SRI、易与 workspace 源码版本错位）。
import '@vaebe/ccui-theme/darkTheme.css'
import '@vitepress-code-preview/container/dist/style.css'
import 'virtual:uno.css'

// 文档站直接引用 AI 源码，生产构建会跳过组件的转发入口及其样式。
import.meta.glob('../../../ai/ui/*/src/*.scss', { eager: true })

export default {
  ...DefaultTheme,
  Layout,
  enhanceApp(ctx: EnhanceAppContext) {
    DefaultTheme.enhanceApp(ctx)

    ctx.app.use(ccui as Parameters<typeof ctx.app.use>[0])
    ctx.app.component('IconShowcase', IconShowcase)

    useComponents(ctx.app, DemoPreview)
  },
}
