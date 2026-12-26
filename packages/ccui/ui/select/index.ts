import type { App } from 'vue'
import { register } from '../shared/register'
import Select from './src/select'

Select.install = function (app: App): void {
  register(app, Select)
}

export { Select, Select as CcSelect }

export default {
  title: 'Select 选择器',
  category: '数据录入',
  status: '100%',
  install(app: App): void {
    register(app, Select)
  },
}
