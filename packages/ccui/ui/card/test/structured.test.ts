import { mount } from '@vue/test-utils'
import { expect, it } from 'vite-plus/test'
import { h, nextTick, ref } from 'vue'
import { Badge } from '../../badge'
import { BadgeRibbon } from '../../badge-ribbon'
import { CardMeta } from '../../card-meta'
import { Descriptions, DescriptionsItem } from '../../descriptions'
import { Tag } from '../../tag'
import { Timeline, TimelineItem } from '../../timeline'
import { Card } from '../index'

it('updates slotted status and history inside a customized release card', async () => {
  const done = ref(false)
  const wrapper = mount(BadgeRibbon, {
    props: { text: 'Release', ui: { ribbon: 'release' } },
    slots: {
      default: () =>
        h(Card, { unstyled: true, ui: { body: 'details' } }, () => [
          h(CardMeta, { ui: { title: 'version' } }, { title: () => '3.0' }),
          h(Descriptions, { bordered: true, ui: { label: 'label' } }, () =>
            h(
              DescriptionsItem,
              { ui: { content: 'value' } },
              {
                label: () => 'Status',
                default: () =>
                  h(Badge, {
                    status: done.value ? 'success' : 'processing',
                    text: done.value ? 'Done' : 'Working',
                    ui: { text: 'status' },
                  }),
              },
            ),
          ),
          h(Timeline, { ui: { root: 'history' } }, () =>
            h(TimelineItem, { ui: { content: 'step' } }, () =>
              h(Tag, { ui: { content: 'task' } }, () => (done.value ? 'Published' : 'Review')),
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
