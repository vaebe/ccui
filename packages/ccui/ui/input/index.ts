import type { App } from 'vue'
import { register } from '../shared/register'
import Input from './src/input'

Input.install = function (app: App): void {
  register(app, Input)
}

export { Input, Input as CcInput }

export default {
  title: 'Input 输入框',
  category: '数据录入',
  status: '100%',
  install(app: App): void {
    register(app, Input)
  },
}
