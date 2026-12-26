import type { App } from 'vue'
import { register } from '../shared/register'
import Timeline from './src/timeline'
import TimelineItem from './src/timeline-item'

Timeline.install = function (app: App) {
  register(app, Timeline)
  register(app, TimelineItem)
}

export { Timeline, Timeline as CcTimeline, TimelineItem, TimelineItem as CcTimelineItem }
export type { TimelineItemProps, TimelineItemType, TimelineProps } from './src/timeline-types'

export default {
  title: 'Timeline 时间线',
  category: '数据展示',
  status: '100%',
  install(app: App) {
    Timeline.install(app)
  },
}
