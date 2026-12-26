import type { App } from 'vue'
import { register } from '../shared/register'
import CheckBox from './src/check-box'
import CheckBoxGroup from './src/check-box-group'

CheckBox.install = function (app: App): void {
  register(app, CheckBox)
  register(app, CheckBoxGroup)
}

export { CheckBox, CheckBox as CcCheckBox }

export default {
  title: 'CheckBox 多选框',
  category: '数据录入',
  status: '100%',
  install(app: App): void {
    register(app, CheckBox)
    register(app, CheckBoxGroup)
  },
}
