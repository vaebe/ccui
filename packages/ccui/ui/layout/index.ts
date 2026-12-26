import type { App } from 'vue'
import { register } from '../shared/register'
import { Content, Footer, Header, Layout, Sider } from './src/layout'
export type { LayoutProps, SiderBreakpoint, SiderProps, SiderTheme } from './src/layout-types'

const components = [Layout, Header, Footer, Content, Sider]

;(Layout as any).install = function (app: App): void {
  components.forEach((c) => register(app, c))
}

export {
  Content,
  Content as CcContent,
  Footer,
  Footer as CcFooter,
  Header,
  Header as CcHeader,
  Layout,
  Layout as CcLayout,
  Sider,
  Sider as CcSider,
}

export default {
  title: 'Layout 布局',
  category: '布局',
  status: '100%',
  install(app: App): void {
    components.forEach((c) => register(app, c))
  },
}
