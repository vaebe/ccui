import { mount } from '@vue/test-utils'
import { expect, it } from 'vite-plus/test'
import { CcLinkPreview } from '@vaebe/ccui-ai'

it('shows the supplied link and opens the current record after replacement', async () => {
  const link = { title: '阅读指南', url: 'https://example.org/guide', description: '入门教程' }
  const wrapper = mount(CcLinkPreview, { props: { link } })
  expect(wrapper.text()).toContain('https://example.org/guide')
  const updated = { ...link, title: 'Updated' }
  await wrapper.setProps({ link: updated })
  await wrapper.get('button').trigger('click')
  expect(wrapper.emitted('open')).toEqual([[updated]])
})
