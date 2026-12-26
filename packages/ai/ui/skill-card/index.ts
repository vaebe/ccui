import './src/skill-card.scss'
import { createContextCard } from '../shared/context-card'
export type { ContextCardItem as SkillCardItem, ContextCardProps as SkillCardProps } from '../shared/context-card'

export const CcSkillCard = createContextCard('CcSkillCard', 'skill')
