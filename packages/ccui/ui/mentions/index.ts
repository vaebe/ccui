import type { App } from 'vue'
import { register } from '../shared/register'
import Mentions from './src/mentions'

Mentions.install = function (app: App): void {
  register(app, Mentions)
}

export { Mentions, Mentions as CcMentions }

export default {
  title: 'Mentions 提及',
  category: '数据录入',
  status: '80%',
  install(app: App): void {
    register(app, Mentions)
  },
}
