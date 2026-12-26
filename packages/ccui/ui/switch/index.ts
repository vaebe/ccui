import type { App } from 'vue'
import { register } from '../shared/register'
import Switch from './src/switch'

Switch.install = function (app: App): void {
  register(app, Switch)
}

export { Switch, Switch as CcSwitch }

export default {
  title: 'Switch 开关',
  category: '数据录入',
  status: '100%',
  install(app: App): void {
    register(app, Switch)
  },
}
