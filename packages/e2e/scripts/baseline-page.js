import { createApp, h, ref } from 'vue'
import { CcButton, CcConfigProvider } from '../../ccui/build/vue-ccui.es.js'

const dark = ref(false)
window.toggleTheme = () => {
  dark.value = !dark.value
}
createApp({
  render() {
    return h(CcConfigProvider, { theme: { algorithm: dark.value ? 'dark' : 'default' } }, () =>
      Array.from({ length: 100 }, (_, i) => h(CcButton, { key: i }, () => 'Button ' + (i + 1))),
    )
  },
}).mount('#app')
