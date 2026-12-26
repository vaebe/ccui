import { createApp, defineAsyncComponent, type Component } from 'vue'
import checkBoxes from '../../ccui/ui/check-box'
import App from './App.vue'
import './style.css'

const fixtures = import.meta.glob<Component>('./fixtures/ai/*.vue', { import: 'default' })
const selected = new URLSearchParams(location.search).get('ai')
const load = fixtures[`./fixtures/ai/${selected}.vue`]
const app = createApp(load ? defineAsyncComponent(load) : App)
if (!load) app.use(checkBoxes)
app.mount('#app')
