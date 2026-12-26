import type { App } from 'vue'
import { register } from '../shared/register'
import BackTop from './src/back-top'
import FloatButton from './src/float-button'

FloatButton.install = function (app: App): void {
  register(app, FloatButton)
  register(app, BackTop)
}

export { BackTop, BackTop as CcBackTop, FloatButton, FloatButton as CcFloatButton }
export type { BackTopProps, FloatButtonProps, FloatButtonShape, FloatButtonType } from './src/float-button-types'

export default {
  title: 'FloatButton 悬浮按钮',
  category: '通用',
  status: '100%',
  install(app: App): void {
    register(app, FloatButton)
    register(app, BackTop)
  },
}
