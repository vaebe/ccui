import { createApp, defineAsyncComponent, type Component } from 'vue'
import App from './App.vue'
import './style.css'

const fixtures = import.meta.glob<Component>('./fixtures/ai/*.vue', { import: 'default' })
const selected = new URLSearchParams(location.search).get('ai')
const load = fixtures[`./fixtures/ai/${selected}.vue`]
createApp(load ? defineAsyncComponent(load) : App).mount('#app')
