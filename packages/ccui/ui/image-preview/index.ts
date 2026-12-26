import type { App } from 'vue'
import { register } from '../shared/register'
import ImagePreview from './src/image-preview'

ImagePreview.install = function (app: App): void {
  register(app, ImagePreview)
}

export { ImagePreview, ImagePreview as CcImagePreview }

export type { ImagePreviewControl, ImagePreviewProps, ImagePreviewItem } from './src/image-preview-types'

export default {
  title: 'ImagePreview 图片预览',
  category: '数据展示',
  status: '80%',
  install(app: App): void {
    register(app, ImagePreview)
  },
}
