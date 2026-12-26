import { createApp, compile, reactive, ref } from 'vue'
import { CcButton } from '../../../../ccui/ui/button'
import { CcInput } from '../../../../ccui/ui/input'
import { CcSwitch } from '../../../../ccui/ui/switch'
import { CcTag } from '../../../../ccui/ui/tag'
import { CcConfigProvider } from '../../../../ccui/ui/config-provider'

const theme = reactive({})
function report(error: unknown) {
  parent.postMessage({ error: String(error) }, '*')
}

let mounted = false
window.addEventListener('message', ({ source, data }) => {
  if (source !== parent || !data?.theme) return
  Object.assign(theme, data.theme)
  if (mounted) return
  mounted = true
  try {
    const render = compile(`<cc-config-provider :theme="theme">${data.template}</cc-config-provider>`, {
      onError(error) {
        throw error
      },
    })
    const app = createApp({
      components: { CcConfigProvider, CcButton, CcInput, CcSwitch, CcTag },
      setup: () => ({ theme, count: ref(0) }),
      render,
    })
    app.config.errorHandler = report
    app.mount('#preview')
  } catch (error) {
    report(error)
  }
})
