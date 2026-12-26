import type { App } from 'vue'
import message from './src/message'
import { useMessage } from './src/use-message'

export { message, useMessage }
export type { MessageHandle, MessageOptions } from './src/message-types'
export type { UseMessageReturn } from './src/use-message'
export const Message = message

export { Message as CcMessage }

export default {
  title: 'Message 全局提示',
  category: '反馈',
  status: '100%',
  install(app: App): void {
    app.config.globalProperties.$message = message
  },
}
