import type { App } from 'vue'
import { register } from '../shared/register'
import { Panel, Splitter } from './src/splitter'

;(Splitter as any).install = function (app: App): void {
  register(app, Splitter)
  register(app, Panel)
}

export { Panel, Panel as CcPanel, Splitter, Splitter as CcSplitter }

export default {
  title: 'Splitter 分隔面板',
  category: '布局',
  status: '100%',
  install(app: App): void {
    register(app, Splitter)
    register(app, Panel)
  },
}
