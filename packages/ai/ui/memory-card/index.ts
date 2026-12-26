import './src/memory-card.scss'
import { createContextCard } from '../shared/context-card'
export type { ContextCardItem as MemoryCardItem, ContextCardProps as MemoryCardProps } from '../shared/context-card'

export const CcMemoryCard = createContextCard('CcMemoryCard', 'memory')
