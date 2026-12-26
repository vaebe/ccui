import { defineComponent, type ExtractPublicPropTypes, type PropType, type SlotsType } from 'vue'
import { uiProps, useNamespace } from '../../shared/ui'
export interface PromptItem {
  id: string | number
  label: string
  disabled?: boolean
}
const choiceProps = {
  ...uiProps<'button'>(),
  items: { type: Array as PropType<readonly PromptItem[]>, required: true as const },
}
export type PromptsProps = ExtractPublicPropTypes<typeof choiceProps>
export const CcPrompts = defineComponent({
  name: 'CcPrompts',
  props: choiceProps,
  slots: Object as SlotsType<{ item: { item: PromptItem } }>,
  emits: { select: (_item: PromptItem) => true },
  setup(props, { emit, slots }) {
    const ns = useNamespace('prompts')
    function select(item: PromptItem) {
      emit('select', item)
    }
    return () => (
      <div class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
        {props.items.map((item) => (
          <button
            type="button"
            key={item.id}
            class={[ns.e('button'), props.ui?.button]}
            disabled={item.disabled}
            onClick={() => select(item)}
          >
            {slots.item?.({ item }) ?? item.label}
          </button>
        ))}
      </div>
    )
  },
})
