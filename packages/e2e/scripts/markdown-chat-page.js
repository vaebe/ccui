import { h } from 'vue'
import { CcMarkdown } from '../../ai/ui/markdown'
import { mountChat } from './mount-chat.js'

mountChat(({ item }) =>
  item.role === 'assistant' ? h(CcMarkdown, { content: item.content, highlight: false }) : item.content,
)
