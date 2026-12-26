import type { App } from 'vue'
import { register } from '../shared/register'
import RangePicker from './src/range-picker'

RangePicker.install = function (app: App): void {
  register(app, RangePicker)
}

export { RangePicker, RangePicker as CcRangePicker }

export default {
  title: 'RangePicker 日期范围',
  category: '数据录入',
  status: '80%',
  install(app: App): void {
    register(app, RangePicker)
  },
}
