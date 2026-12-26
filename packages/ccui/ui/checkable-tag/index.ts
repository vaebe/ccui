import type { App } from 'vue'
import { register } from '../shared/register'
import CheckableTag from './src/checkable-tag'
import CheckableTagGroup from './src/checkable-tag-group'

const install = (app: App): void => {
  register(app, CheckableTag)
  register(app, CheckableTagGroup)
}

CheckableTag.install = install

export { CheckableTag, CheckableTag as CcCheckableTag, CheckableTagGroup, CheckableTagGroup as CcCheckableTagGroup }

export type {
  CheckableTagGroupContext,
  CheckableTagGroupProps,
  CheckableTagOption,
  CheckableTagProps,
  CheckableTagSize,
  CheckableTagValue,
} from './src/checkable-tag-types'

export { checkableTagGroupInjectionKey } from './src/checkable-tag-types'

export default {
  title: 'CheckableTag 可勾选标签',
  category: '通用',
  status: '90%',
  install,
}
