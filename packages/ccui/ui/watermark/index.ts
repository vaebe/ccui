import type { App } from 'vue'
import { register } from '../shared/register'
import Watermark from './src/watermark'
export type { WatermarkFont, WatermarkProps } from './src/watermark-types'

Watermark.install = function (app: App): void {
  register(app, Watermark)
}

export { Watermark, Watermark as CcWatermark }

export default {
  title: 'Watermark 水印',
  category: '数据展示',
  status: '100%',
  install(app: App): void {
    register(app, Watermark)
  },
}
