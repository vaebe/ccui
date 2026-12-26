import type { App } from 'vue'
import { register } from '../shared/register'
import ColorPicker from './src/color-picker'

ColorPicker.install = function (app: App): void {
  register(app, ColorPicker)
}

export { ColorPicker, ColorPicker as CcColorPicker }

export default {
  title: 'ColorPicker 颜色选择器',
  category: '数据录入',
  status: '80%',
  install(app: App): void {
    register(app, ColorPicker)
  },
}
