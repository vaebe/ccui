import type { App } from 'vue'
import { register } from '../shared/register'
import BorderBeam from './src/border-beam'

BorderBeam.install = function (app: App): void {
  register(app, BorderBeam)
}

export { BorderBeam, BorderBeam as CcBorderBeam }
export type { BorderBeamColor, BorderBeamColorStop, BorderBeamProps } from './src/border-beam-types'
export { borderBeamPresetKeys, borderBeamPresets } from './src/border-beam-presets'
export type { BorderBeamPreset } from './src/border-beam-presets'

export default {
  title: 'BorderBeam 边框流光',
  category: '通用',
  status: '100%',
  install(app: App): void {
    register(app, BorderBeam)
  },
}
