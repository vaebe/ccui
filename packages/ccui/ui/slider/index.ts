import type { App } from 'vue'
import { register } from '../shared/register'
import Slider from './src/slider'

Slider.install = function (app: App): void {
  register(app, Slider)
}

export { Slider, Slider as CcSlider }

export default {
  title: 'Slider 滑块',
  category: '数据录入',
  status: '100%',
  install(app: App): void {
    register(app, Slider)
  },
}
