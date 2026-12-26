import type { App } from 'vue'
import { register } from '../shared/register'
import Image from './src/image'
export type { ImageFit, ImageProps } from './src/image-types'

Image.install = function (app: App): void {
  register(app, Image)
}

export { Image, Image as CcImage }

export default {
  title: 'Image 图片',
  category: '数据展示',
  status: '100%',
  install(app: App): void {
    register(app, Image)
  },
}
