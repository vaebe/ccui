import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import { CcMemoryCard, CcSkillCard, CcAgentCard } from '@vaebe/ccui-ai'

it.each([
  [CcMemoryCard, '记忆'],
  [CcSkillCard, '技能'],
  [CcAgentCard, '智能体'],
] as const)('identifies %s and selects only the latest available item', async (Card, label) => {
  const wrapper = mount(Card)
  expect(wrapper.text()).toContain(label)
  expect(wrapper.get('button').element.disabled).toBe(true)
  await wrapper.setProps({ item: { id: 'old', title: '旧版', disabled: true } })
  expect(wrapper.text()).toContain('不可用')
  await wrapper.get('button').trigger('click')
  expect(wrapper.emitted('select')).toBeUndefined()
  await wrapper.setProps({ item: { id: 0, title: '新版', description: '<b>摘要</b>' }, selected: true })
  expect(wrapper.text()).not.toContain('旧版')
  expect(wrapper.text()).toContain('<b>摘要</b>')
  expect(wrapper.get('button').attributes('aria-pressed')).toBe('true')
  await wrapper.get('button').trigger('click')
  expect(wrapper.emitted('select')).toEqual([[0]])
})
