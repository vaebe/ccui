import { defineComponent, useId, useModel, watch, ref, type PropType, type ExtractPublicPropTypes } from 'vue'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'

export interface SuggestionItem {
  trigger: '@' | '/'
  label: string
  value?: string
}
export interface SuggestionHandle {
  keydown: (event: KeyboardEvent) => void
}
const suggestionProps = {
  ...uiProps<'option'>(),
  items: { type: Array as PropType<readonly SuggestionItem[]>, required: true as const },
  active: { type: Number, default: 0 },
  label: String,
  id: String,
}
export type SuggestionProps = ExtractPublicPropTypes<typeof suggestionProps>
export const CcSuggestion = defineComponent({
  name: 'CcSuggestion',
  props: suggestionProps,
  emits: { 'update:active': (_index: number) => true, select: (_item: SuggestionItem) => true, cancel: () => true },
  setup(props, { emit, slots, expose }) {
    const ns = useNamespace('suggestion')
    const t = useAiText({
      'zh-CN': { list: '输入建议' },
      'en-US': { list: 'Suggestions' },
      'ja-JP': { list: '入力候補' },
      'ko-KR': { list: '입력 제안' },
    })
    const fallbackId = useId()
    const list = ref<HTMLElement>()
    const active = useModel(props, 'active')
    watch(
      () => props.items.length,
      (length) => {
        if (active.value >= length) active.value = 0
      },
    )
    watch(active, (index) => list.value?.children[index]?.scrollIntoView?.({ block: 'nearest' }), { flush: 'post' })
    function keydown(event: KeyboardEvent) {
      const count = props.items.length
      if (event.isComposing || event.shiftKey || !count) return
      switch (event.key) {
        case 'ArrowUp':
        case 'ArrowDown':
          active.value = (active.value + count + (event.key === 'ArrowDown' ? 1 : -1)) % count
          break
        case 'Enter':
          if (!event.repeat && props.items[active.value]) emit('select', props.items[active.value])
          break
        case 'Escape':
          emit('cancel')
          break
        default:
          return
      }
      event.preventDefault()
    }
    expose({ keydown } satisfies SuggestionHandle)
    return () => {
      const id = props.id || fallbackId
      return (
        <div
          role="listbox"
          tabindex={0}
          id={id}
          ref={list}
          aria-label={t('list', props.label)}
          aria-activedescendant={props.items.length ? id + '-' + active.value : undefined}
          onKeydown={keydown}
          class={[ns.b(), props.ui?.root]}
          data-unstyled={props.unstyled || undefined}
        >
          {props.items.map((item, index) => (
            <div
              key={index}
              role="option"
              id={id + '-' + index}
              aria-selected={active.value === index}
              class={[ns.e('option'), props.ui?.option]}
              onMousedown={(event) => event.preventDefault()}
              onClick={() => emit('select', item)}
            >
              {slots.default?.({ item }) ?? item.trigger + item.label}
            </div>
          ))}
        </div>
      )
    }
  },
})
