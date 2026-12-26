import type { App } from 'vue'
import { register } from '../shared/register'
import Steps from './src/steps'

// Keep the types documented for Steps available from the same public entry as the component.
export type { StepItem, StepsDirection, StepsProps, StepsSize, StepsType, StepStatus } from './src/steps-types'

Steps.install = function (app: App): void {
  register(app, Steps)
}

export { Steps, Steps as CcSteps }

export default {
  title: 'Steps 步骤条',
  category: '导航',
  status: '100%',
  install(app: App): void {
    register(app, Steps)
  },
}
