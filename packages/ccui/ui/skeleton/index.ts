import type { App } from 'vue'
import { register } from '../shared/register'
import Skeleton from './src/skeleton'

Skeleton.install = function (app: App): void {
  register(app, Skeleton)
}

export { Skeleton, Skeleton as CcSkeleton }
export type {
  SkeletonAvatarShape,
  SkeletonParagraphShape,
  SkeletonProps,
  SkeletonTitleShape,
} from './src/skeleton-types'

export default {
  title: 'Skeleton 骨架屏',
  category: '反馈',
  status: '100%',
  install(app: App): void {
    register(app, Skeleton)
  },
}
