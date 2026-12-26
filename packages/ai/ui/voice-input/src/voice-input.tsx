import { defineComponent, type ExtractPublicPropTypes } from 'vue'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'
import { Mic } from '@vaebe/ccui-icons/icons/mic'
import { Stop } from '@vaebe/ccui-icons/icons/stop'
const voiceInputProps = {
  ...uiProps<'icon' | 'label'>(),
  recording: Boolean,
  disabled: Boolean,
  startLabel: String,
  stopLabel: String,
}
export type VoiceInputProps = ExtractPublicPropTypes<typeof voiceInputProps>
export const CcVoiceInput = defineComponent({
  name: 'CcVoiceInput',
  props: voiceInputProps,
  emits: { start: () => true, stop: () => true },
  setup(props, { emit }) {
    const ns = useNamespace('voice-input')
    const t = useAiText({
      'zh-CN': { start: '开始录音', stop: '停止录音' },
      'en-US': { start: 'Start recording', stop: 'Stop recording' },
      'ja-JP': { start: '録音開始', stop: '録音停止' },
      'ko-KR': { start: '녹음 시작', stop: '녹음 중지' },
    })
    function toggle() {
      if (props.disabled) return
      if (props.recording) emit('stop')
      else emit('start')
    }
    return () => (
      <button
        type="button"
        class={[ns.b(), props.ui?.root]}
        data-unstyled={props.unstyled || undefined}
        aria-pressed={props.recording}
        disabled={props.disabled}
        onClick={toggle}
      >
        <span class={[ns.e('icon'), props.ui?.icon]} aria-hidden="true">
          {props.recording ? <Stop /> : <Mic />}
        </span>
        <span class={[ns.e('label'), props.ui?.label]}>
          {props.recording ? t('stop', props.stopLabel) : t('start', props.startLabel)}
        </span>
      </button>
    )
  },
})
