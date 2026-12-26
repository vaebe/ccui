import type { App } from 'vue'
import notification from './src/notification'
import { useNotification } from './src/use-notification'

export { notification, useNotification }
export type { NotificationHandle, NotificationOptions } from './src/notification-types'
export type { UseNotificationReturn } from './src/use-notification'
export const Notification = notification

export { Notification as CcNotification }

export default {
  title: 'Notification 通知',
  category: '反馈',
  status: '100%',
  install(app: App): void {
    app.config.globalProperties.$notification = notification
  },
}
