import type { App } from 'vue'
import { register } from '../shared/register'
import TimePicker from './src/time-picker'

TimePicker.install = function (app: App): void {
  register(app, TimePicker)
}

export { TimePicker, TimePicker as CcTimePicker }

export default {
  title: 'TimePicker 时间选择框',
  category: '数据录入',
  status: '80%',
  install(app: App): void {
    register(app, TimePicker)
  },
}
