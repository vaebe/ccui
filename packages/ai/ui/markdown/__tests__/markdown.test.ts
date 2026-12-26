import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import { CcMarkdown } from '@vaebe/ccui-ai'

it('converges to the same safe document when an open fence closes', async () => {
  const start = '<img src=x onerror=alert(1)> [test](javascript:alert(1))\n\n~~~js\nconst x = "<b>"'
  const live = mount(CcMarkdown, { props: { content: start } })
  expect(live.get('code').text()).toBe('const x = "<b>"')
  const content = start + '\n~~~\n\n| A | B |\n|---|---|\n| 1 | **2** |'
  await live.setProps({ content })
  expect(live.html()).toBe(mount(CcMarkdown, { props: { content } }).html())
  expect(live.get('td strong').text()).toBe('2')
  expect(live.find('img,a,b').exists()).toBe(false)
})

it('handles split tokens and discards the previous stream on replacement and clear', async () => {
  const live = mount(CcMarkdown, { props: { content: '' } })
  let content = ''
  for (const chunk of ['# 标题\n\n', '**任', '务**\n\n', '- [x] 完成\n\n', '[链接](https://example.com)']) {
    content += chunk
    await live.setProps({ content })
  }
  expect(live.get('strong').text()).toBe('任务')
  expect(live.get('input').element.checked).toBe(true)
  expect(live.get('a').attributes('href')).toBe('https://example.com')
  await live.setProps({ content: '新回答' })
  expect(live.text()).toBe('新回答')
  await live.setProps({ content: '' })
  expect(live.text()).toBe('')
})

it('renders untrusted links, HTML and remote images without activating them', () => {
  const content =
    '[bad](javascript:alert) [data](data:text/html,x) ![替代文字](https://example.com/x)\n\n<script>alert(1)</script>'
  const live = mount(CcMarkdown, { props: { content } })
  expect(live.find('a,img,script').exists()).toBe(false)
  expect(live.text()).toContain('替代文字')
  expect(live.text()).toContain('<script>alert(1)</script>')
})

it('keeps formula and code rendering local to each message', () => {
  const content = '$x^2$\n\n~~~js\nhello\n~~~'
  const plain = mount(CcMarkdown, { props: { content } })
  const rich = mount(CcMarkdown, { props: { content, math: true }, slots: { code: () => 'custom code' } })
  expect(plain.text()).toContain('$x^2$')
  expect(plain.find('.ccui-math').exists()).toBe(false)
  expect(plain.get('code').text()).toBe('hello')
  expect(rich.get('.ccui-math').attributes('data-inline')).toBeTruthy()
  expect(rich.text()).toContain('custom code')
})
