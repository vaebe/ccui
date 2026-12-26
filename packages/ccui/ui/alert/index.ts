import type { App } from 'vue'
import { register } from '../shared/register'
import Alert from './src/alert'

// Keep the documented component contracts importable from Alert's public entry.
export type { AlertProps, AlertType } from './src/alert-types'

Alert.install = function (app: App): void {
  register(app, Alert)
}

export { Alert, Alert as CcAlert }

export default {
  title: 'Alert 警告提示',
  category: '反馈',
  status: '100%',
  install(app: App): void {
    register(app, Alert)
  },
}
