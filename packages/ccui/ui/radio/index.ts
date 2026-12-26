import type { App } from 'vue'
import { register } from '../shared/register'
import Radio from './src/radio'
import RadioGroup from './src/radio-group'

Radio.install = function (app: App): void {
  register(app, Radio)
  register(app, RadioGroup)
}

export { Radio, Radio as CcRadio, RadioGroup, RadioGroup as CcRadioGroup }

export default {
  title: 'Radio 单选框',
  category: '数据录入',
  status: '100%',
  install(app: App): void {
    register(app, Radio)
    register(app, RadioGroup)
  },
}
