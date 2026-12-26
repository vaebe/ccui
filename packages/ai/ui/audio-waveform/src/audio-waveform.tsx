import { defineComponent, type ExtractPublicPropTypes, type PropType } from 'vue'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'
const waveformProps = {
  ...uiProps<'bar' | 'empty'>(),
  samples: Array as PropType<readonly number[]>,
  label: String,
  emptyLabel: String,
}
export type AudioWaveformProps = ExtractPublicPropTypes<typeof waveformProps>
export const CcAudioWaveform = defineComponent({
  name: 'CcAudioWaveform',
  props: waveformProps,
  setup(props) {
    const ns = useNamespace('audio-waveform')
    const t = useAiText({
      'zh-CN': { label: '音频波形', empty: '暂无音频' },
      'en-US': { label: 'Audio waveform', empty: 'No audio' },
      'ja-JP': { label: '音声波形', empty: '音声なし' },
      'ko-KR': { label: '오디오 파형', empty: '오디오 없음' },
    })
    return () => {
      const samples = props.samples ?? []
      const label = samples.length ? t('label', props.label) : t('empty', props.emptyLabel)
      return (
        <span
          class={[ns.b(), props.ui?.root]}
          data-unstyled={props.unstyled || undefined}
          role="img"
          aria-label={label}
          style={{ columnGap: Math.min(1, 25 / samples.length) + '%' }}
        >
          {samples.length ? (
            samples.map((sample, index) => {
              const amplitude = Number.isFinite(sample) ? Math.min(1, Math.abs(sample)) : 0
              return <span key={index} class={[ns.e('bar'), props.ui?.bar]} style={{ height: amplitude * 100 + '%' }} />
            })
          ) : (
            <span class={[ns.e('empty'), props.ui?.empty]}>{label}</span>
          )}
        </span>
      )
    }
  },
})
