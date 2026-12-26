import type { App } from 'vue'
import { register } from '../shared/register'
import Progress from './src/progress'
export type { ProgressProps, ProgressSize, ProgressStatus, ProgressType } from './src/progress-types'

Progress.install = function (app: App): void {
  register(app, Progress)
}

export { Progress, Progress as CcProgress }

export default {
  title: 'Progress 进度条',
  category: '反馈',
  status: '100%',
  install(app: App): void {
    register(app, Progress)
  },
}
