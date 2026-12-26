import type { App } from 'vue'
import { register } from '../shared/register'
import Affix from './src/affix'

Affix.install = function (app: App): void {
  register(app, Affix)
}

export { Affix, Affix as CcAffix }

export default {
  title: 'Affix 固钉',
  category: '导航',
  status: '100%',
  install(app: App): void {
    register(app, Affix)
  },
}
