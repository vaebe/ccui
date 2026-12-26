import { defineComponent, type PropType, type ExtractPublicPropTypes } from 'vue'
import { ChevronLeft } from '@vaebe/ccui-icons/icons/chevron-left'
import { ChevronRight } from '@vaebe/ccui-icons/icons/chevron-right'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'

type Id = string | number
export interface BranchChange {
  messageId: Id
  branchId: Id
}
const branchProps = {
  ...uiProps<'previous' | 'next' | 'position'>(),
  messageId: { type: [String, Number], required: true as const },
  branchIds: Array as PropType<readonly Id[] | null>,
  currentId: [String, Number] as PropType<Id | null>,
  disabled: Boolean,
}
export type BranchSelectorProps = ExtractPublicPropTypes<typeof branchProps>
export const CcBranchSelector = defineComponent({
  name: 'CcBranchSelector',
  props: branchProps,
  emits: { change: (_target: BranchChange) => true },
  setup(props, { emit }) {
    const ns = useNamespace('branch-selector')
    const t = useAiText({
      'zh-CN': { label: '消息分支', previous: '上一分支', next: '下一分支', empty: '暂无分支' },
      'en-US': { label: 'Message branches', previous: 'Previous branch', next: 'Next branch', empty: 'No branches' },
      'ja-JP': { label: 'メッセージの分岐', previous: '前の分岐', next: '次の分岐', empty: '分岐なし' },
      'ko-KR': { label: '메시지 분기', previous: '이전 분기', next: '다음 분기', empty: '분기 없음' },
    })
    return () => {
      const ids = props.branchIds ?? []
      const index = props.currentId == null ? -1 : ids.indexOf(props.currentId)
      function button(direction: 'previous' | 'next') {
        const previous = direction === 'previous'
        const branchId = ids[index + (previous ? -1 : 1)]
        const disabled = props.disabled || index < 0 || branchId == null
        return (
          <button
            type="button"
            class={[ns.e('button'), props.ui?.[direction]]}
            disabled={disabled}
            aria-label={t(direction)}
            onClick={() => {
              if (!disabled) emit('change', { messageId: props.messageId, branchId })
            }}
          >
            {previous ? <ChevronLeft /> : <ChevronRight />}
          </button>
        )
      }
      return (
        <div
          role="group"
          aria-label={t('label')}
          class={[ns.b(), props.ui?.root]}
          data-unstyled={props.unstyled || undefined}
        >
          {button('previous')}
          <output dir="ltr" class={[ns.e('position'), props.ui?.position]}>
            {ids.length ? `${index < 0 ? '—' : index + 1} / ${ids.length}` : t('empty')}
          </output>
          {button('next')}
        </div>
      )
    }
  },
})
