import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import AI, { CcBubble } from '@vaebe/ccui-ai'

describe('CcBubble', () => {
  it('installs under its public name and renders untrusted content as text', () => {
    const wrapper = mount(
      { template: '<cc-bubble content="&lt;b&gt;hello&lt;/b&gt;" role="user" />' },
      { global: { plugins: [AI] } },
    )
    expect(wrapper.get('article').text()).toBe('<b>hello</b>')
    expect(wrapper.find('b').exists()).toBe(false)
    expect(wrapper.getComponent(CcBubble).attributes('data-role')).toBe('user')
  })
})

it('keeps named regions and replaces content when a slot is provided', () => {
  const wrapper = mount(CcBubble, {
    props: { content: 'fallback', unstyled: true, ui: { root: 'message', content: 'custom' }, roleLabel: 'Vae' },
    slots: { avatar: 'V', header: 'Author', default: () => h('b', 'Rich text'), footer: 'Copy' },
  })
  expect(wrapper.classes()).toContain('message')
  expect(wrapper.attributes('aria-label')).toBe('Vae')
  expect(wrapper.attributes()).toHaveProperty('data-unstyled')
  expect(wrapper.get('.custom b').text()).toBe('Rich text')
  expect(wrapper.text()).toBe('VAuthorRich textCopy')
})

it('follows live locale changes and falls back to Chinese without replacing user content', async () => {
  const { CcConfigProvider } = await import('@vaebe/ccui')
  const wrapper = mount(CcConfigProvider, { slots: { default: () => h(CcBubble, { content: 'abc' }) } })
  for (const [locale, label] of Object.entries({
    'zh-CN': '助手',
    'en-US': 'Assistant',
    'ja-JP': 'アシスタント',
    'ko-KR': '어시스턴트',
    'fr-FR': '助手',
  })) {
    await wrapper.setProps({ locale: { locale } })
    expect(wrapper.get('article').attributes('aria-label')).toBe(label)
    expect(wrapper.text()).toBe('abc')
  }
})
