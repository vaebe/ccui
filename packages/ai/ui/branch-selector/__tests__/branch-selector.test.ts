import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import { CcBranchSelector } from '@vaebe/ccui-ai'

it('requests the exact branch without switching before the app confirms', async () => {
  const wrapper = mount(CcBranchSelector, { props: { messageId: 0, branchIds: [1, '1', 0], currentId: '1' } })
  expect(wrapper.get('output').text()).toBe('2 / 3')
  const [previous, next] = wrapper.findAll('button')
  await next.trigger('click')
  await previous.trigger('click')
  expect(wrapper.emitted('change')).toEqual([[{ messageId: 0, branchId: 0 }], [{ messageId: 0, branchId: 1 }]])
  expect(wrapper.get('output').text()).toBe('2 / 3')
  await wrapper.setProps({ messageId: 'other', branchIds: [0, 1] })
  expect(wrapper.findAll('button:disabled')).toHaveLength(2)
  await wrapper.setProps({ currentId: 0 })
  await next.trigger('click')
  expect(wrapper.emitted('change')?.at(-1)).toEqual([{ messageId: 'other', branchId: 1 }])
})
