import {
  defineComponent,
  ref,
  computed,
  useId,
  nextTick,
  watchPostEffect,
  type PropType,
  useModel,
  watch,
  type ExtractPublicPropTypes,
} from 'vue'
import { Paperclip } from '@vaebe/ccui-icons/icons/paperclip'
import { ArrowUp } from '@vaebe/ccui-icons/icons/arrow-up'
import { Stop } from '@vaebe/ccui-icons/icons/stop'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'
import { CcAttachments } from '../../attachments'
import { fileTransfers } from '../../attachments/src/transfer'
import { CcSuggestion, type SuggestionItem, type SuggestionHandle } from '../../suggestion'

const senderProps = {
  ...uiProps<'tags' | 'editor' | 'toolbar' | 'action'>(),
  modelValue: { type: String, default: '' },
  files: { type: Array as PropType<File[]>, default: () => [] },
  running: Boolean,
  disabled: Boolean,
  suggestions: Array as PropType<readonly SuggestionItem[]>,
  placeholder: String,
  sendLabel: String,
  stopLabel: String,
}
export type SenderProps = ExtractPublicPropTypes<typeof senderProps>
export const CcSender = defineComponent({
  name: 'CcSender',
  props: senderProps,
  emits: {
    'update:files': (_files: File[]) => true,
    'update:modelValue': (_value: string) => true,
    send: (_text: string, _files: File[]) => true,
    stop: () => true,
    select: (_item: SuggestionItem) => true,
  },
  setup(props, { emit, slots }) {
    const ns = useNamespace('sender')
    const t = useAiText({
      'zh-CN': { add: '添加附件', input: '输入消息', send: '发送', stop: '停止' },
      'en-US': { add: 'Attach files', input: 'Message', send: 'Send', stop: 'Stop' },
      'ja-JP': { add: '添付ファイルを追加', input: 'メッセージを入力', send: '送信', stop: '停止' },
      'ko-KR': { add: '첨부 파일 추가', input: '메시지 입력', send: '전송', stop: '중지' },
    })
    const draft = useModel(props, 'modelValue')
    const files = useModel(props, 'files')
    const picker = ref<HTMLInputElement>()
    function add(added: File[]) {
      if (!props.disabled && added.length) files.value = [...files.value, ...added]
    }
    const transfers = fileTransfers(add)
    const composing = ref(false)
    const stopping = ref(false)
    watch(
      () => props.running,
      () => {
        stopping.value = false
      },
    )
    function blocked() {
      return (
        props.disabled ||
        (props.running ? stopping.value : composing.value || (!draft.value.trim() && !files.value.length))
      )
    }
    function act() {
      if (blocked()) return
      if (props.running) {
        stopping.value = true
        emit('stop')
      } else emit('send', draft.value, [...files.value])
    }
    const editor = ref<HTMLTextAreaElement>()
    // Older browsers need an explicit height when the draft changes.
    watchPostEffect(() => {
      const el = editor.value
      if (!el || globalThis.CSS?.supports?.('field-sizing', 'content')) return
      el.style.height = 'auto'
      if (draft.value) el.style.height = el.scrollHeight + 'px'
    })
    const menu = ref<SuggestionHandle>()
    const menuId = useId()
    const active = ref(0)
    const cursor = ref(-1)
    function dismiss() {
      cursor.value = -1
    }
    function search() {
      const input = editor.value
      cursor.value =
        input && !composing.value && input.selectionStart === input.selectionEnd ? input.selectionStart : -1
      active.value = 0
    }
    const match = computed(() =>
      cursor.value < 0 ? null : draft.value.slice(0, cursor.value).match(/([@/])([^\s@/]*)$/u),
    )
    const options = computed(() => {
      const token = match.value
      if (!token || props.disabled) return []
      return (
        props.suggestions?.filter(
          (item) => item.trigger === token[1] && item.label.toLowerCase().includes(token[2].toLowerCase()),
        ) ?? []
      )
    })
    function select(item: SuggestionItem) {
      if (!match.value) return
      const suffix = draft.value.slice(cursor.value)
      const prefix = draft.value.slice(0, match.value.index) + item.trigger + (item.value ?? item.label)
      const value = prefix + (/^\s/u.test(suffix) ? '' : ' ') + suffix
      dismiss()
      draft.value = value
      emit('select', item)
      nextTick(() => {
        editor.value?.focus()
        const end = prefix.length + 1
        editor.value?.setSelectionRange(end, end)
      })
    }
    function keydown(event: KeyboardEvent) {
      if (composing.value || event.isComposing || event.keyCode === 229) return
      menu.value?.keydown(event)
      if (event.defaultPrevented) return
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End', 'Tab'].includes(event.key)) dismiss()
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault()
        if (!event.repeat && !props.running) act()
      }
    }
    return () => (
      <div class={[ns.b(), props.ui?.root]} data-unstyled={props.unstyled || undefined} {...transfers}>
        {files.value.length > 0 && (
          <CcAttachments
            unstyled={props.unstyled}
            disabled={props.disabled}
            modelValue={files.value}
            onUpdate:modelValue={(value) => {
              files.value = value
            }}
          />
        )}
        {slots.tags && <div class={[ns.e('tags'), props.ui?.tags]}>{slots.tags()}</div>}
        <textarea
          ref={editor}
          aria-autocomplete="list"
          aria-controls={options.value.length ? menuId : undefined}
          aria-activedescendant={options.value.length ? menuId + '-' + active.value : undefined}
          onBlur={dismiss}
          onClick={dismiss}
          rows={1}
          class={[ns.e('editor'), props.ui?.editor]}
          aria-label={t('input', props.placeholder)}
          placeholder={t('input', props.placeholder)}
          value={draft.value}
          disabled={props.disabled}
          onCompositionstart={() => {
            composing.value = true
            dismiss()
          }}
          onCompositionend={() => {
            composing.value = false
            search()
          }}
          onInput={(e) => {
            draft.value = (e.target as HTMLTextAreaElement).value
            search()
          }}
          onKeydown={keydown}
        />
        {options.value.length > 0 && (
          <CcSuggestion
            ref={menu}
            unstyled={props.unstyled}
            id={menuId}
            items={options.value}
            active={active.value}
            onUpdate:active={(value) => {
              active.value = value
            }}
            onCancel={dismiss}
            onSelect={select}
          />
        )}
        <div class={[ns.e('toolbar'), props.ui?.toolbar]}>
          <input
            ref={picker}
            type="file"
            hidden
            multiple
            disabled={props.disabled}
            onChange={(e) => {
              const input = e.target as HTMLInputElement
              add(Array.from(input.files ?? []))
              input.value = ''
            }}
          />
          <button
            type="button"
            class={ns.e('attach')}
            disabled={props.disabled}
            aria-label={t('add')}
            title={t('add')}
            onClick={() => picker.value?.click()}
          >
            <Paperclip size={18} />
          </button>
          {slots.toolbar?.()}
          {slots.model?.()}
          <div class={ns.e('actions')}>
            {slots.voice?.()}
            <button
              type="button"
              class={[ns.e('action'), props.ui?.action]}
              aria-label={props.running ? t('stop', props.stopLabel) : t('send', props.sendLabel)}
              title={props.running ? t('stop', props.stopLabel) : t('send', props.sendLabel)}
              disabled={blocked()}
              onClick={act}
            >
              {props.running ? <Stop size={18} /> : <ArrowUp size={20} />}
            </button>
          </div>
        </div>
      </div>
    )
  },
})
