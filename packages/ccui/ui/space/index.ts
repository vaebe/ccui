import type { App } from 'vue'
import { register } from '../shared/register'
import Space from './src/space'

Space.install = function (app: App): void {
  register(app, Space)
}

export { Space, Space as CcSpace }

export type { SpaceAlign, SpaceDirection, SpaceProps, SpaceSize } from './src/space-types'

export default {
  title: 'Space 间距',
  category: '布局',
  status: '100%',
  install(app: App): void {
    register(app, Space)
  },
}
