import { mount } from '@vue/test-utils'
import { expect, it } from 'vite-plus/test'
import { CcSources } from '@vaebe/ccui-ai'

it('selects the numbered record even when two titles are identical', async () => {
  const sources = [
    { id: 1, title: 'Notes' },
    { id: 0, title: 'Notes', description: 'Final' },
  ]
  const wrapper = mount(CcSources, { props: { sources, activeId: 0 } })
  const active = wrapper.get('button[aria-current="true"]')
  expect(active.text()).toContain('[2]')
  expect(active.text()).toContain('Final')
  await active.trigger('click')
  expect(wrapper.emitted('select')).toEqual([[sources[1]]])
})
