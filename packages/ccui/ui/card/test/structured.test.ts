import { mount } from '@vue/test-utils'
import { expect, it } from 'vite-plus/test'
import { h, nextTick, ref } from 'vue'
import { CcBadge } from '../../badge'
import { CcBadgeRibbon } from '../../badge-ribbon'
import { CcCardMeta } from '../../card-meta'
import { CcDescriptions, CcDescriptionsItem } from '../../descriptions'
import { CcTag } from '../../tag'
import { CcTimeline, CcTimelineItem } from '../../timeline'
import { CcCard } from '../index'

it('updates slotted status and history inside a customized release card', async () => {
  const done = ref(false)
  const wrapper = mount(CcBadgeRibbon, {
    props: { text: 'Release', ui: { ribbon: 'release' } },
    slots: {
      default: () =>
        h(CcCard, { unstyled: true, ui: { body: 'details' } }, () => [
          h(CcCardMeta, { ui: { title: 'version' } }, { title: () => '3.0' }),
          h(CcDescriptions, { bordered: true, ui: { label: 'label' } }, () =>
            h(
              CcDescriptionsItem,
              { ui: { content: 'value' } },
              {
                label: () => 'Status',
                default: () =>
                  h(CcBadge, {
                    status: done.value ? 'success' : 'processing',
                    text: done.value ? 'Done' : 'Working',
                    ui: { text: 'status' },
                  }),
              },
            ),
          ),
          h(CcTimeline, { ui: { root: 'history' } }, () =>
            h(CcTimelineItem, { ui: { content: 'step' } }, () =>
              h(CcTag, { ui: { content: 'task' } }, () => (done.value ? 'Published' : 'Review')),
            ),
          ),
        ]),
    },
  })
  expect(wrapper.get('.release').text()).toBe('Release')
  expect(wrapper.get('[data-unstyled] .details .version').text()).toBe('3.0')
  expect(wrapper.get('.label').text()).toBe('Status')
  expect(wrapper.get('.value .status').text()).toBe('Working')
  expect(wrapper.get('.history .step .task').text()).toBe('Review')
  done.value = true
  await nextTick()
  expect(wrapper.get('.value .status').text()).toBe('Done')
  expect(wrapper.get('.history .step .task').text()).toBe('Published')
})
