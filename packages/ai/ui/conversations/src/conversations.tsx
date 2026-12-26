import { defineComponent, type ExtractPublicPropTypes, type PropType, type SlotsType } from 'vue'
import { uiProps, useNamespace } from '../../shared/ui'
export interface ConversationItem {
  id: string | number
  label: string
  disabled?: boolean
}
const choiceProps = {
  ...uiProps<'button'>(),
  items: { type: Array as PropType<readonly ConversationItem[]>, required: true as const },
  modelValue: [String, Number],
}
export type ConversationsProps = ExtractPublicPropTypes<typeof choiceProps>
export const CcConversations = defineComponent({
  name: 'CcConversations',
  props: choiceProps,
  slots: Object as SlotsType<{ item: { item: ConversationItem } }>,
  emits: { 'update:modelValue': (_id: string | number) => true, select: (_item: ConversationItem) => true },
  setup(props, { emit, slots }) {
    const ns = useNamespace('conversations')
    function select(item: ConversationItem) {
      emit('update:modelValue', item.id)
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
            aria-current={props.modelValue === item.id || undefined}
            onClick={() => select(item)}
          >
            {slots.item?.({ item }) ?? item.label}
          </button>
        ))}
      </div>
    )
  },
})
