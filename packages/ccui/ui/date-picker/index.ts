import type { App } from 'vue'
import { register } from '../shared/register'
import DatePicker from './src/date-picker'

DatePicker.install = function (app: App): void {
  register(app, DatePicker)
}

export { DatePicker, DatePicker as CcDatePicker }

export default {
  title: 'DatePicker 日期选择框',
  category: '数据录入',
  status: '80%',
  install(app: App): void {
    register(app, DatePicker)
  },
}
