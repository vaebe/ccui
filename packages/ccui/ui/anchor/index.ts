import type { App } from 'vue'
import { register } from '../shared/register'
import Anchor from './src/anchor'

Anchor.install = function (app: App): void {
  register(app, Anchor)
}

export { Anchor, Anchor as CcAnchor }
export type { AnchorLink, AnchorProps } from './src/anchor-types'

export default {
  title: 'Anchor 锚点',
  category: '导航',
  status: '100%',
  install(app: App): void {
    register(app, Anchor)
  },
}
