import { createApp } from 'vue'
import CCUI from '@vaebe/ccui'
import '@vaebe/ccui/style.css'
import Full from './Full.vue'

createApp(Full).use(CCUI).mount('#app')
