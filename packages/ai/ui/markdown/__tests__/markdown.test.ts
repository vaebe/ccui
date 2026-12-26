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
