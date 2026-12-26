import { mount } from '@vue/test-utils'
import { expect, it } from 'vite-plus/test'
import { CcArtifact } from '@vaebe/ccui-ai'

it('shows the supplied artifact and opens the current record after replacement', async () => {
  const artifact = { id: 'report', title: '项目周报', content: '周五上线' }
  const wrapper = mount(CcArtifact, { props: { artifact } })
  expect(wrapper.text()).toContain('周五上线')
  const updated = { ...artifact, title: 'Updated' }
  await wrapper.setProps({ artifact: updated })
  await wrapper.get('button').trigger('click')
  expect(wrapper.emitted('open')).toEqual([[updated]])
})
