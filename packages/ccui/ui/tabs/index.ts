import type { App } from 'vue'
import { register } from '../shared/register'
import Tab from './src/components/tab/tab'
import Tabs from './src/tabs'

Tabs.install = function (app: App): void {
  register(app, Tabs)
  register(app, Tab)
}

export { Tab, Tab as CcTab, Tabs, Tabs as CcTabs }

export default {
  title: 'Tabs 选项卡',
  category: '导航',
  status: '100%',
  install(app: App): void {
    register(app, Tabs)
    register(app, Tab)
  },
}
