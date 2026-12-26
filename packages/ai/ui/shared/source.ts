import type { PropType } from 'vue'

export interface SourceItem {
  id: string | number
  title: string
  url?: string
  description?: string
}
export const sourcesProp = { type: Array as PropType<readonly SourceItem[]>, required: true } as const
