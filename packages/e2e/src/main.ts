import { createApp } from 'vue'
import checkBoxes from '../../ccui/ui/check-box'
import App from './App.vue'
import './style.css'

const app = createApp(App)
app.use(checkBoxes)
app.mount('#app')
