import type { App } from 'vue'
import { register } from '../shared/register'
import AutoComplete from './src/auto-complete'

AutoComplete.install = function (app: App): void {
  register(app, AutoComplete)
}

export { AutoComplete, AutoComplete as CcAutoComplete }

export default {
  title: 'AutoComplete 自动完成',
  category: '数据录入',
  status: '80%',
  install(app: App): void {
    register(app, AutoComplete)
  },
}
