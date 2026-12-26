import type { App } from 'vue'
import { register } from '../shared/register'
import Form from './src/form'
import FormItem from './src/form-item'
import FormList from './src/form-list'
import FormProvider from './src/form-provider'

const FormInstall = Form as typeof Form & { install: (app: App) => void }

FormInstall.install = function (app: App): void {
  register(app, Form)
  register(app, FormItem)
  register(app, FormList)
  register(app, FormProvider)
}

export {
  Form,
  Form as CcForm,
  FormItem,
  FormItem as CcFormItem,
  FormList,
  FormList as CcFormList,
  FormProvider,
  FormProvider as CcFormProvider,
}
export type {
  FormChangeInfo,
  FormFinishInfo,
  FormInstance,
  FormLayout,
  FormListField,
  FormListOperation,
  FormNamePath,
  FormRequiredMark,
  FormRule,
  FormRules,
  FormValidateError,
  FormValidateMessages,
  FormValidateTrigger,
} from './src/form-types'

export default {
  title: 'Form 表单',
  category: '数据录入',
  status: '95%',
  install(app: App): void {
    register(app, Form)
    register(app, FormItem)
    register(app, FormList)
    register(app, FormProvider)
  },
}
