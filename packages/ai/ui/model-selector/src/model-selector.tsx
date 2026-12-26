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
    return () => {
      const options = props.options ?? []
      const available = options.some((o) => !o.disabled)
      const value = options.find((o) => o.value === props.modelValue)?.value ?? ''
      function change(event: Event) {
        const select = event.currentTarget as HTMLSelectElement
        const target = options.find((o) => o.value === select.value)
        select.value = value
        if (!target || target.disabled || props.disabled) return
        emit('update:modelValue', target.value)
        emit('select', target)
      }
      return (
        <select
          class={[ns.b(), props.ui?.root]}
          data-unstyled={props.unstyled || undefined}
          aria-label={t('label', props.label)}
          value={value}
          disabled={props.disabled || !available}
          onChange={change}
        >
          <option value="" disabled hidden>
            {t(available ? 'choose' : 'empty', props.placeholder)}
          </option>
          {options.map((o) => (
            <option key={o.value} value={o.value} disabled={o.disabled} class={[ns.e('option'), props.ui?.option]}>
              {o.label}
            </option>
          ))}
        </select>
      )
    }
  },
})
