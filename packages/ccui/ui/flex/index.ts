import type { App } from 'vue'
import { register } from '../shared/register'
import Flex from './src/flex'
export type { FlexAlign, FlexJustify, FlexProps, FlexWrap } from './src/flex-types'

Flex.install = function (app: App): void {
  register(app, Flex)
}

export { Flex, Flex as CcFlex }

export default {
  title: 'Flex 弹性布局',
  category: '布局',
  status: '100%',
  install(app: App): void {
    register(app, Flex)
  },
}
