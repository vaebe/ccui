import type { App } from 'vue'
import { register } from '../shared/register'
import Tag from './src/tag'

Tag.install = function (app: App): void {
  register(app, Tag)
}

export { Tag, Tag as CcTag }

export default {
  title: 'Tag 标签',
  category: '通用',
  status: '100%',
  install(app: App): void {
    register(app, Tag)
  },
}
