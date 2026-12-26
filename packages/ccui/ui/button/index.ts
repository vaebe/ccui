import type { App } from 'vue'
import { register } from '../shared/register'
import Button from './src/button'
import ButtonGroup from './src/button-group'

// 平铺导出：模板用 <cc-button-group>，TSX 用 import { CcButtonGroup }
// 不做 React 风格的 Button.Group 静态属性挂载（详见 docs-notes/decisions/benchmark-principles.md）
Button.install = function (app: App): void {
  register(app, Button)
  register(app, ButtonGroup)
}

export { Button, Button as CcButton, ButtonGroup, ButtonGroup as CcButtonGroup }

export type {
  ButtonGroupProps,
  ButtonIconPosition,
  ButtonLoading,
  ButtonLoadingObject,
  ButtonNativeType,
  ButtonProps,
  ButtonSizeType,
  ButtonType,
} from './src/button-types'

export default {
  title: 'Button 按钮',
  category: '通用',
  status: '100%',
  install(app: App): void {
    register(app, Button)
    register(app, ButtonGroup)
  },
}
