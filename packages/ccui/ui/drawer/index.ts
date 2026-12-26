import type { App } from 'vue'
import { register } from '../shared/register'
import Drawer from './src/drawer'

Drawer.install = function (app: App): void {
  register(app, Drawer)
}

export { Drawer, Drawer as CcDrawer }

export default {
  title: 'Drawer 抽屉',
  category: '反馈',
  status: '100%',
  install(app: App): void {
    register(app, Drawer)
  },
}
