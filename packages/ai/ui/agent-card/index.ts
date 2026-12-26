import './src/agent-card.scss'
import { createContextCard } from '../shared/context-card'
export type { ContextCardItem as AgentCardItem, ContextCardProps as AgentCardProps } from '../shared/context-card'

export const CcAgentCard = createContextCard('CcAgentCard', 'agent')
