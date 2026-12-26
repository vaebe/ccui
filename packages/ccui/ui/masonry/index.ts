import type { App } from 'vue'
import { register } from '../shared/register'
import Masonry from './src/masonry'
export type { MasonryColumns, MasonryProps } from './src/masonry-types'

Masonry.install = function (app: App): void {
  register(app, Masonry)
}

export { Masonry, Masonry as CcMasonry }

export default {
  title: 'Masonry 瀑布流',
  category: '布局',
  status: '100%',
  install(app: App): void {
    register(app, Masonry)
  },
}
