import { defineComponent, type ExtractPublicPropTypes, type PropType } from 'vue'
import { uiProps, useAiText, useNamespace } from './ui'

export interface ContextCardItem {
  id: string | number
  title: string
  description?: string
  disabled?: boolean
}
const cardProps = {
  ...uiProps<'kind' | 'title' | 'description'>(),
  item: Object as PropType<ContextCardItem | null>,
  selected: Boolean,
}
export type ContextCardProps = ExtractPublicPropTypes<typeof cardProps>

export function createContextCard(name: string, kind: 'memory' | 'skill' | 'agent') {
  return defineComponent({
    name,
    props: cardProps,
    emits: { select: (_id: ContextCardItem['id']) => true },
    setup(props, { emit }) {
      const ns = useNamespace(kind + '-card')
      const t = useAiText({
        'zh-CN': { memory: '记忆', skill: '技能', agent: '智能体', empty: '暂无内容', disabled: '不可用' },
        'en-US': { memory: 'Memory', skill: 'Skill', agent: 'Agent', empty: 'No content', disabled: 'Unavailable' },
        'ja-JP': { memory: 'メモリ', skill: 'スキル', agent: 'エージェント', empty: '内容なし', disabled: '利用不可' },
        'ko-KR': { memory: '메모리', skill: '스킬', agent: '에이전트', empty: '내용 없음', disabled: '사용 불가' },
      })
      return () => {
        const item = props.item
        const empty = !item?.title.trim()
        return (
          <button
            type="button"
            class={[ns.b(), props.ui?.root]}
            data-unstyled={props.unstyled || undefined}
            aria-pressed={!empty && props.selected}
            disabled={empty || item?.disabled}
            onClick={() => {
              if (item && !empty && !item.disabled) emit('select', item.id)
            }}
          >
            <span class={[ns.e('kind'), props.ui?.kind]}>
              {t(kind)}
              {item?.disabled && ' · ' + t('disabled')}
            </span>
            <strong class={[ns.e('title'), props.ui?.title]}>{empty ? t('empty') : item?.title}</strong>
            {!empty && item?.description && (
              <span class={[ns.e('description'), props.ui?.description]}>{item.description}</span>
            )}
          </button>
        )
      }
    },
  })
}
