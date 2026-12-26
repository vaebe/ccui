import type { App } from 'vue'
import { register } from '../shared/register'
import Divider from './src/divider'

Divider.install = function (app: App): void {
  register(app, Divider)
}

export { Divider, Divider as CcDivider }
export type { BorderStyleType, ContentPositionType, DirectionType, DividerProps } from './src/divider-types'

export default {
  title: 'Divider 分隔线',
  category: '布局',
  status: '100%',
  install(app: App): void {
    register(app, Divider)
  },
}
