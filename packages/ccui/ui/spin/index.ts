import type { App } from 'vue'
import { register } from '../shared/register'
import Spin from './src/spin'
export type { SpinProps, SpinSize } from './src/spin-types'

Spin.install = function (app: App): void {
  register(app, Spin)
}

export { Spin, Spin as CcSpin }

export default {
  title: 'Spin 加载中',
  category: '反馈',
  status: '100%',
  install(app: App): void {
    register(app, Spin)
  },
}
