import type { App } from 'vue'
import { register } from '../shared/register'
import Avatar from './src/avatar'

export type { AvatarProps, FitType, GenderType } from './src/avatar-types'

Avatar.install = function (app: App): void {
  register(app, Avatar)
}

export { Avatar, Avatar as CcAvatar }

export default {
  title: 'Avatar 头像',
  category: '数据展示',
  status: '100%',
  install(app: App): void {
    register(app, Avatar)
  },
}
