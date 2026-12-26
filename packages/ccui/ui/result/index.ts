import type { App } from 'vue'
import { register } from '../shared/register'
import Result from './src/result'

// Keep the documented result contract importable from the public entry.
export type { ResultProps, ResultStatus } from './src/result-types'

Result.install = function (app: App): void {
  register(app, Result)
}

export { Result, Result as CcResult }

export default {
  title: 'Result 结果',
  category: '反馈',
  status: '100%',
  install(app: App): void {
    register(app, Result)
  },
}
