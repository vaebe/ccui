import { defineComponent, h, type SlotsType, type ExtractPublicPropTypes, type PropType } from 'vue'
import { uiProps, useNamespace } from '../../shared/ui'
import { CcBubble, type BubbleRole } from '../../bubble'
export interface BubbleListItem {
  id: string | number
  role?: BubbleRole
  content: string
  roleLabel?: string
}
const listProps = {
  ...uiProps<'item'>(),
  items: { type: Array as PropType<readonly BubbleListItem[]>, required: true as const },
}
export type BubbleListProps = ExtractPublicPropTypes<typeof listProps>
export const CcBubbleList = defineComponent({
  name: 'CcBubbleList',
  props: listProps,
  slots: Object as SlotsType<
    Record<'header' | 'content' | 'footer' | 'avatar', { item: BubbleListItem; index: number }>
  >,
  setup(props, { slots }) {
    const ns = useNamespace('bubble-list')
    return () => (
      <ol class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined}>
        {props.items.map((item, index) => {
          const scope = { item, index }
          return (
            <li class={[ns.e('item'), props.ui?.item]} key={item.id}>
              {h(
                CcBubble,
                { role: item.role, roleLabel: item.roleLabel, content: item.content, unstyled: props.unstyled },
                slots.header || slots.content || slots.footer || slots.avatar
                  ? {
                      avatar: slots.avatar && (() => slots.avatar(scope)),
                      header: slots.header && (() => slots.header(scope)),
                      default: slots.content && (() => slots.content(scope)),
                      footer: slots.footer && (() => slots.footer(scope)),
                    }
                  : undefined,
              )}
            </li>
          )
        })}
      </ol>
    )
  },
})
