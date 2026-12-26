import type { App } from 'vue'
import { register } from '../shared/register'
import Transfer from './src/transfer'

Transfer.install = function (app: App): void {
  register(app, Transfer)
}

export { Transfer, Transfer as CcTransfer }

export default {
  title: 'Transfer 穿梭框',
  category: '数据录入',
  status: '80%',
  install(app: App): void {
    register(app, Transfer)
  },
}
