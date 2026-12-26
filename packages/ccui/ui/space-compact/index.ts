import type { App } from 'vue'
import { register } from '../shared/register'
import SpaceCompact from './src/space-compact'

SpaceCompact.install = function (app: App): void {
  register(app, SpaceCompact)
}

export { SpaceCompact, SpaceCompact as CcSpaceCompact }

export type { SpaceCompactDirection, SpaceCompactProps, SpaceCompactSize } from './src/space-compact-types'

export default {
  title: 'SpaceCompact 紧凑组合',
  category: '布局',
  status: '90%',
  install(app: App): void {
    register(app, SpaceCompact)
  },
}
