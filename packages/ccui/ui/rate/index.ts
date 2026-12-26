import type { App } from 'vue'
import { register } from '../shared/register'
import Rate from './src/rate'
export type { RateProps } from './src/rate-types'

Rate.install = function (app: App): void {
  register(app, Rate)
}

export { Rate, Rate as CcRate }

export default {
  title: 'Rate 评分',
  category: '数据录入',
  status: '100%',
  install(app: App): void {
    register(app, Rate)
  },
}
