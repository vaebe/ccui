import { mount } from '@vue/test-utils'
import { it, expect } from 'vitest'
import { CcSender } from '@vaebe/ccui-ai'

it('waits for an explicit send after IME confirmation and leaves completion to the app', async () => {
  const wrapper = mount(CcSender, { props: { modelValue: '你好' } })
  const input = wrapper.get('textarea')
  await input.trigger('compositionstart')
  await input.trigger('keydown', { key: 'Enter' })
  await input.trigger('compositionend')
  await input.trigger('keydown', { key: 'Enter', keyCode: 229 })
  expect(wrapper.emitted('send')).toBeUndefined()
  await input.trigger('keydown', { key: 'Enter' })
  await input.trigger('keydown', { key: 'Enter', repeat: true })
  expect(wrapper.emitted('send')).toEqual([['你好', []]])
  await wrapper.setProps({ running: true })
  const stop = wrapper.get('[aria-label="停止"]')
  await stop.trigger('click')
  await stop.trigger('click')
  expect(wrapper.emitted('stop')).toHaveLength(1)
  expect(stop.attributes()).toHaveProperty('disabled')
  await wrapper.setProps({ running: false })
  expect(wrapper.find('[aria-label="发送"]').exists()).toBe(true)
})

it('updates built-in actions for the current language without translating an attachment or draft', async () => {
  const { h } = await import('vue')
  const { CcConfigProvider } = await import('@vaebe/ccui')
  const file = new File(['abc'], '名字.txt')
  const wrapper = mount(CcConfigProvider, {
    slots: { default: () => h(CcSender, { modelValue: '你好', files: [file] }) },
  })
  for (const [locale, send, remove] of [
    ['zh-CN', '发送', '移除'],
    ['en-US', 'Send', 'Remove'],
    ['ja-JP', '送信', '削除'],
    ['ko-KR', '전송', '삭제'],
  ]) {
    await wrapper.setProps({ locale: { locale } })
    expect(wrapper.find(`[aria-label="${send}"]`).exists()).toBe(true)
    expect(wrapper.find(`[aria-label="${remove} 名字.txt"]`).exists()).toBe(true)
    expect(wrapper.get('textarea').element.value).toBe('你好')
  }
})
