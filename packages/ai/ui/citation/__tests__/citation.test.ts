import { mount } from '@vue/test-utils'
import { expect, it } from 'vite-plus/test'
import { CcCitation } from '@vaebe/ccui-ai'

it('keeps a citation attached to its source when the bibliography changes', async () => {
  const source = { id: 'b', title: 'Meeting' }
  const wrapper = mount(CcCitation, { props: { sources: [{ id: 'a', title: 'Notes' }, source], sourceId: 'b' } })
  expect(wrapper.get('button').text()).toBe('[2]')
  await wrapper.setProps({ sources: [source] })
  expect(wrapper.get('button').text()).toBe('[1]')
  await wrapper.get('button').trigger('click')
  expect(wrapper.emitted('select')).toEqual([[source]])
  await wrapper.setProps({ sources: [] })
  expect(wrapper.text()).toContain('来源缺失')
  expect(wrapper.find('button').exists()).toBe(false)
})
