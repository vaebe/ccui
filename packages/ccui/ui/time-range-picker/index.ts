import type { App } from 'vue'
import { register } from '../shared/register'
import TimeRangePicker from './src/time-range-picker'

TimeRangePicker.install = function (app: App): void {
  register(app, TimeRangePicker)
}

export { TimeRangePicker, TimeRangePicker as CcTimeRangePicker }

export default {
  title: 'TimeRangePicker 时间范围选择',
  category: '数据录入',
  status: '60%',
  install(app: App): void {
    register(app, TimeRangePicker)
  },
}
