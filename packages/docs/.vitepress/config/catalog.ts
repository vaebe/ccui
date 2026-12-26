import { existsSync, readFileSync } from 'node:fs'
import sidebar from './sidebar'

const [guide, ...components] = sidebar['/']

// A component enters the directory when its runnable documentation lands.
const categories = [
  ['对话交互', 'bubble bubble-list sender conversations prompts welcome message-actions attachments suggestion'],
  ['内容渲染', 'markdown code-block mermaid math citation sources link-preview file-card artifact'],
  ['智能体', 'thinking tool-call tool-result task-plan task-progress approval terminal code-diff execution-timeline'],
  [
    'AI 辅助',
    'model-selector token-usage context-usage voice-input audio-waveform memory-card skill-card agent-card branch-selector',
  ],
]

const ai = categories.map(([text, names]) => ({
  text,
  items: names.split(' ').flatMap((name) => {
    const file = new URL(`../../ai/${name}/index.md`, import.meta.url)
    if (!existsSync(file)) return []
    const title = readFileSync(file, 'utf8').match(/^# (.+)$/m)?.[1]
    return [{ text: title?.replace(/^Cc(?=[A-Z])/, '') ?? name, link: `/ai/${name}/` }]
  }),
}))

export default {
  '/ai/': [{ text: 'AI 组件', link: '/ai/' }, ...ai.filter((group) => group.items.length)],
  '/components/': [{ text: '基础组件', link: '/components/' }, ...components],
  '/': [guide],
}
