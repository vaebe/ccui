import type { App } from 'vue'
import { register } from '../shared/register'
import Popconfirm from './src/popconfirm'

Popconfirm.install = function (app: App): void {
  register(app, Popconfirm)
}

export { Popconfirm, Popconfirm as CcPopconfirm }

export default {
  title: 'Popconfirm 气泡确认',
  category: '反馈',
  status: '100%',
  install(app: App): void {
    register(app, Popconfirm)
  },
}
