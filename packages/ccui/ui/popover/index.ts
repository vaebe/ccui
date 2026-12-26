import type { App } from 'vue'
import { register } from '../shared/register'
import Popover from './src/popover'
export type { PopoverAlign, PopoverEffect, PopoverPlacement, PopoverProps, PopoverTrigger } from './src/popover-types'

Popover.install = function (app: App): void {
  register(app, Popover)
}

export { Popover, Popover as CcPopover }

export default {
  title: 'Popover 弹出框',
  category: '反馈',
  status: '100%',
  install(app: App): void {
    register(app, Popover)
  },
}
