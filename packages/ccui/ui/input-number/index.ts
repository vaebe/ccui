import type { App } from 'vue'
import { register } from '../shared/register'
import InputNumber from './src/input-number'

InputNumber.install = function (app: App) {
  register(app, InputNumber)
}

export { InputNumber, InputNumber as CcInputNumber }

export default {
  title: 'InputNumber 数字输入框',
  category: '数据录入',
  status: '100%',
  install(app: App) {
    register(app, InputNumber)
  },
}
