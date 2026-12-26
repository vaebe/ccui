import { mount } from '@vue/test-utils'
import { expect, it } from 'vite-plus/test'
import { CcFileCard } from '@vaebe/ccui-ai'

it('shows the supplied file and opens the current record after replacement', async () => {
  const file = { id: 7, name: '会议记录.pdf', size: '12 KB', description: '最终版' }
  const wrapper = mount(CcFileCard, { props: { file } })
  expect(wrapper.text()).toContain('12 KB')
  const updated = { ...file, name: 'Updated' }
  await wrapper.setProps({ file: updated })
  await wrapper.get('button').trigger('click')
  expect(wrapper.emitted('open')).toEqual([[updated]])
})
