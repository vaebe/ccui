import type { App } from 'vue'
import { register } from '../shared/register'
import Badge from './src/badge'

// Keep the documented prop contract available from the public component entry.
export type { BadgeProps, BadgeStatus } from './src/badge-types'

Badge.install = function (app: App): void {
  register(app, Badge)
}

export { Badge, Badge as CcBadge }

export default {
  title: 'Badge 徽标数',
  category: '数据展示',
  status: '100%',
  install(app: App): void {
    register(app, Badge)
  },
}
