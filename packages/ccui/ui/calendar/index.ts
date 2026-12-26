import type { App } from 'vue'
import { register } from '../shared/register'
import Calendar from './src/calendar'

Calendar.install = function (app: App): void {
  register(app, Calendar)
}

export { Calendar, Calendar as CcCalendar }

export default {
  title: 'Calendar 日历',
  category: '数据录入',
  status: '100%',
  install(app: App): void {
    register(app, Calendar)
  },
}
