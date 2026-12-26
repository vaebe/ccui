import type { PropType } from 'vue'

export type ControlSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type Ui<Part extends string = never> = Partial<Record<'root' | Part, string>>

/** Declare only the areas the component actually renders. Vue merges class on single roots. */
export function uiProps<Part extends string = never>() {
  return {
    ui: Object as PropType<Ui<Part>>,
    unstyled: Boolean,
  } as const
}
