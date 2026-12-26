import type { App } from 'vue'
import { register } from '../shared/register'
import SkeletonNode from './src/skeleton-node'

SkeletonNode.install = function (app: App): void {
  register(app, SkeletonNode)
}

export { SkeletonNode, SkeletonNode as CcSkeletonNode }

export type { SkeletonNodeProps } from './src/skeleton-node-types'

export default {
  title: 'SkeletonNode 自定义骨架',
  category: '反馈',
  status: '90%',
  install(app: App): void {
    register(app, SkeletonNode)
  },
}
