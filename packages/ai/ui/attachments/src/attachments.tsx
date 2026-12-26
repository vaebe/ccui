import { defineComponent, ref, useModel, watch, onBeforeUnmount, type PropType, type ExtractPublicPropTypes } from 'vue'
import { Close } from '@vaebe/ccui-icons/icons/close'
import { uiProps, useNamespace, useAiText } from '../../shared/ui'
import { fileTransfers } from './transfer'

const attachmentProps = {
  ...uiProps<'item' | 'preview' | 'remove'>(),
  modelValue: { type: Array as PropType<File[]>, default: () => [] },
  disabled: Boolean,
  label: String,
}
export type AttachmentsProps = ExtractPublicPropTypes<typeof attachmentProps>
export const CcAttachments = defineComponent({
  name: 'CcAttachments',
  props: attachmentProps,
  emits: {
    'update:modelValue': (_files: File[]) => true,
    remove: (_file: File) => true,
    preview: (_file: File) => true,
  },
  setup(props, { emit }) {
    const ns = useNamespace('attachments')
    const t = useAiText({
      'zh-CN': { files: '附件', preview: '预览', remove: '移除', close: '关闭' },
      'en-US': { files: 'Attachments', preview: 'Preview', remove: 'Remove', close: 'Close' },
      'ja-JP': { files: '添付ファイル', preview: 'プレビュー', remove: '削除', close: '閉じる' },
      'ko-KR': { files: '첨부 파일', preview: '미리 보기', remove: '삭제', close: '닫기' },
    })
    const files = useModel(props, 'modelValue')
    const transfers = fileTransfers((added) => {
      if (!props.disabled) files.value = [...files.value, ...added]
    })
    const dialog = ref<HTMLDialogElement>()
    const preview = ref<{ file: File; url: string }>()
    function clear() {
      if (preview.value) URL.revokeObjectURL(preview.value.url)
      preview.value = undefined
    }
    onBeforeUnmount(clear)
    watch(
      files,
      (value) => {
        if (preview.value && !value.includes(preview.value.file)) dialog.value?.close()
      },
      { deep: true },
    )
    function open(file: File) {
      clear()
      preview.value = { file, url: URL.createObjectURL(file) }
      dialog.value?.showModal()
      emit('preview', file)
    }
    function remove(file: File, index: number) {
      files.value = files.value.filter((_, i) => i !== index)
      emit('remove', file)
    }
    return () => (
      <div
        role="group"
        tabindex={props.disabled ? undefined : 0}
        aria-label={t('files', props.label)}
        class={[ns.b(), props.ui?.root]}
        data-unstyled={props.unstyled || undefined}
        {...transfers}
      >
        {files.value.map((file, index) => (
          <div key={index} class={[ns.e('item'), props.ui?.item]}>
            {file.type.startsWith('image/') ? (
              <button
                type="button"
                class={ns.e('name')}
                aria-label={t('preview') + ' ' + file.name}
                onClick={() => open(file)}
              >
                {file.name}
              </button>
            ) : (
              <span class={ns.e('name')}>{file.name}</span>
            )}
            <button
              type="button"
              disabled={props.disabled}
              aria-label={t('remove') + ' ' + file.name}
              class={[ns.e('remove'), props.ui?.remove]}
              onClick={() => remove(file, index)}
            >
              <Close size={16} />
            </button>
          </div>
        ))}
        <dialog
          ref={dialog}
          class={[ns.e('preview'), props.ui?.preview]}
          aria-label={preview.value?.file.name}
          onClose={clear}
        >
          <button type="button" aria-label={t('close')} onClick={() => dialog.value?.close()}>
            <Close />
          </button>
          {preview.value && <img alt={preview.value.file.name} src={preview.value.url} />}
        </dialog>
      </div>
    )
  },
})
