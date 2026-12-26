import { createApp, h, ref, nextTick } from 'vue'
import { CcConfigProvider } from '@vaebe/ccui'
import { CcBubbleList } from '../../ai/ui/bubble-list'

export function mountChat(content) {
  const prose = '会议纪要已整理，下一步由团队确认上线时间。'
  const code = '\x60\x60\x60js\n' + 'const next = true;\n'.repeat(12) + '\x60\x60\x60\n'
  const items = ref(
    Array.from({ length: 500 }, (_, i) => ({
      id: i,
      role: i % 2 ? 'assistant' : 'user',
      content: ((i % 10 === 1 || i % 10 === 3 ? code : '') + prose.repeat(30)).slice(0, 512),
    })),
  )
  items.value.push({ id: 500, role: 'assistant', content: '' })
  createApp({
    render: () =>
      h(CcConfigProvider, null, () => h(CcBubbleList, { items: items.value }, content ? { content } : undefined)),
  }).mount('#app')
  const tail = document.querySelector('li:last-child article')
  window.appendChunk = async (chunk) => {
    items.value.at(-1).content += chunk
    await nextTick()
    tail.scrollIntoView({ block: 'end' })
  }
}
