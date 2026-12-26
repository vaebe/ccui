import type { App } from 'vue'
import { register } from '../shared/register'
import InputOtp from './src/input-otp'

InputOtp.install = function (app: App): void {
  register(app, InputOtp)
}

export { InputOtp, InputOtp as CcInputOtp }

export type {
  InputOtpFormatter,
  InputOtpProps,
  InputOtpSize,
  InputOtpStatus,
  InputOtpType,
} from './src/input-otp-types'

export default {
  title: 'InputOtp 一次性密码',
  category: '数据录入',
  status: '85%',
  install(app: App): void {
    register(app, InputOtp)
  },
}
