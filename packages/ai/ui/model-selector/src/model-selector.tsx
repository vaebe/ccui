import { CcSelect } from '@vaebe/ccui'
import { defineComponent, type ExtractPublicPropTypes, type PropType } from 'vue'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'
export interface ModelOption {
  value: string
  label: string
  disabled?: boolean
}
const modelSelectorProps = {
  ...uiProps<'option'>(),
  modelValue: String,
  options: Array as PropType<readonly ModelOption[]>,
  label: String,
  placeholder: String,
  disabled: Boolean,
}
export type ModelSelectorProps = ExtractPublicPropTypes<typeof modelSelectorProps>
export const CcModelSelector = defineComponent({
  name: 'CcModelSelector',
  props: modelSelectorProps,
  emits: { 'update:modelValue': (_value: string) => true, select: (_option: ModelOption) => true },
  setup(props, { emit }) {
    const ns = useNamespace('model-selector')
    const t = useAiText({
      'zh-CN': { label: '模型', choose: '选择模型', empty: '暂无可用模型' },
      'en-US': { label: 'Model', choose: 'Choose a model', empty: 'No models available' },
      'ja-JP': { label: 'モデル', choose: 'モデルを選択', empty: '利用可能なモデルがありません' },
      'ko-KR': { label: '모델', choose: '모델 선택', empty: '사용 가능한 모델 없음' },
    })
    function choose(value: unknown) {
      const target = props.options?.find((option) => option.value === value)
      if (props.disabled || !target || target.disabled || target.value === props.modelValue) return
      emit('update:modelValue', target.value)
      emit('select', target)
    }
    function typeAhead(event: KeyboardEvent) {
      if (event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.key.length !== 1) return
      const key = event.key.trim().toLowerCase()
      if (!key) return
      const options = props.options ?? []
      const start = options.findIndex((item) => item.value === props.modelValue) + 1
      const match = [...options.slice(start), ...options.slice(0, start)].find(
        (item) => !item.disabled && item.label.toLowerCase().startsWith(key),
      )
      if (match) {
        event.preventDefault()
        choose(match.value)
      }
    }
    return () => {
      const options = props.options ?? []
      const available = options.some((o) => !o.disabled)
      return (
        <CcSelect
          class={[ns.b(), props.ui?.root]}
          ui={{ option: props.ui?.option }}
          unstyled={props.unstyled}
          aria-label={t('label', props.label)}
          modelValue={available ? options.find((o) => o.value === props.modelValue)?.value : undefined}
          placeholder={t(available ? 'choose' : 'empty', props.placeholder)}
          options={options.map((o) => ({ ...o }))}
          disabled={props.disabled || !available}
          onUpdate:modelValue={choose}
          {...{ onKeydown: typeAhead }}
        />
      )
    }
  },
})
