import { CloseCircle } from '@vaebe/ccui-icons/icons/close-circle'
import { Eye } from '@vaebe/ccui-icons/icons/eye'
import { EyeOff } from '@vaebe/ccui-icons/icons/eye-off'
import { textComposition } from './text-composition'
import type { FormItemInjectedContext } from '../../form/src/form-types'
import type { InputProps, InputShowCountObject } from './input-types'
import { computed, defineComponent, getCurrentInstance, inject, onBeforeUpdate, ref, watch } from 'vue'
import { formItemInjectionKey } from '../../form/src/form-types'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { inputProps } from './input-types'
import './input.scss'

function isShowCountObject(value: unknown): value is InputShowCountObject {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export default defineComponent({
  name: 'CInput',
  inheritAttrs: false,
  props: inputProps,
  emits: ['update:modelValue', 'input', 'change', 'focus', 'blur', 'clear', 'press-enter'],
  setup(props: InputProps, { attrs, emit, slots }) {
    const ns = useNamespace('input')
    const inputRef = ref<HTMLInputElement | null>(null)
    const formItem = inject<FormItemInjectedContext | null>(formItemInjectionKey, null)
    const validationStatus = computed(() => formItem?.validateStatus.value ?? '')
    const mergedStatus = computed(() => props.status || validationStatus.value)

    // ── 受控 / 非受控值（defaultValue 仅在首次取） ─────────
    const instance = getCurrentInstance()
    const hasModelValue = () => {
      const vnodeProps = instance?.vnode.props
      return !!vnodeProps && ('modelValue' in vnodeProps || 'model-value' in vnodeProps)
    }
    let modelValueWasProvided = hasModelValue()
    const initial = modelValueWasProvided ? props.modelValue : (props.defaultValue ?? '')
    const inputValue = ref(initial)
    const isPasswordVisible = ref(false)

    // ── 计算属性 ─────────────────────────────────────────
    const showPasswordVisible = computed(() => props.type === 'password' && props.showPassword)

    const currentType = computed(() => {
      if (props.type === 'password' && showPasswordVisible.value && isPasswordVisible.value) {
        return 'text'
      }
      return props.type
    })

    const hasAddonBefore = computed(() => !!props.prepend || !!slots.prepend)
    const hasAddonAfter = computed(() => !!props.append || !!slots.append)

    // showCount：boolean | { formatter }
    const showCountEnabled = computed(() => {
      const v = props.showCount
      return typeof v === 'boolean' ? v : v !== undefined && v !== null
    })
    const showCountFormatter = computed<InputShowCountObject['formatter'] | undefined>(() => {
      const v = props.showCount
      return isShowCountObject(v) ? v.formatter : undefined
    })
    const countText = computed(() => {
      if (!showCountEnabled.value) return ''
      const value = inputValue.value ?? ''
      const count = value.length
      const maxLength = props.maxLength
      if (showCountFormatter.value) {
        return showCountFormatter.value({ value, count, maxLength })
      }
      return maxLength !== undefined ? `${count} / ${maxLength}` : `${count}`
    })

    // ── class ──────────────────────────────────────────
    const getBaseClass = computed(() => {
      const isInteractive = !props.disabled && !props.readonly
      const hasInteractiveSuffix = isInteractive && (props.clearable || showPasswordVisible.value)
      const hasSuffix = hasInteractiveSuffix || !!slots.suffix || showCountEnabled.value
      const hasPrefix = !!slots.prefix

      return {
        [ns.b()]: true,
        [ns.m(props.size)]: !!props.size,
        [ns.m('disabled')]: props.disabled,
        [ns.m('readonly')]: props.readonly,
        [ns.m('clearable')]: props.clearable,
        [ns.m('suffix')]: hasSuffix,
        [ns.m('prefix')]: hasPrefix,
        [ns.m(`status-${mergedStatus.value}`)]: !!mergedStatus.value,
        [ns.m(`variant-${props.variant}`)]: !!props.variant,
      }
    })

    const getWrapperClass = computed(() => ({
      [ns.e('wrapper')]: true,
      [ns.em('wrapper', props.size)]: !!props.size,
      [ns.em('wrapper', 'disabled')]: props.disabled,
      [ns.em('wrapper', `status-${mergedStatus.value}`)]: !!mergedStatus.value,
      [ns.em('wrapper', `variant-${props.variant}`)]: !!props.variant,
    }))

    const inputClass = computed(() => ({
      [ns.e('inner')]: true,
      [ns.m(props.size)]: !!props.size,
      [ns.m('disabled')]: props.disabled,
      [ns.m('readonly')]: props.readonly,
    }))

    // ── 事件 ────────────────────────────────────────────
    const updateValue = (value: string) => {
      inputValue.value = value
      emit('update:modelValue', value)
      emit('input', value)
      formItem?.validate('change')
    }

    const composition = textComposition(() => props.disabled || props.readonly, updateValue)

    const handleChange = (e: Event) => {
      const target = e.target as HTMLInputElement
      emit('change', target.value)
    }

    const handleFocus = (e: FocusEvent) => {
      emit('focus', e)
    }

    const handleBlur = (e: FocusEvent) => {
      emit('blur', e)
      formItem?.validate('blur')
    }

    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && !composition.isComposing(e)) {
        emit('press-enter', e)
      }
    }

    const clearInput = () => {
      updateValue('')
      emit('clear')
      // 清除后把焦点归还输入框，避免清除按钮随 hasClear 消失后焦点丢回 body
      inputRef.value?.focus()
    }

    const togglePasswordVisible = () => {
      isPasswordVisible.value = !isPasswordVisible.value
    }

    watch(
      () => props.modelValue,
      (newVal) => {
        if (newVal !== inputValue.value) {
          inputValue.value = newVal
        }
      },
    )

    // raw prop 从“缺省”切换为显式空字符串时，resolved prop 仍是默认值 ''，
    // 普通 props watcher 不会触发；在组件更新前按 vnode prop 存在性补一次同步。
    onBeforeUpdate(() => {
      const modelValueIsProvided = hasModelValue()
      if (modelValueIsProvided && !modelValueWasProvided && props.modelValue !== inputValue.value) {
        inputValue.value = props.modelValue
      }
      modelValueWasProvided = modelValueIsProvided
    })

    // 当密码显隐能力关闭（type 离开 'password' 或 showPassword 关闭）时，
    // 复位 isPasswordVisible，避免残留显隐态在下次进入 password 模式时直接以明文展示
    watch(
      () => showPasswordVisible.value,
      (v) => {
        if (!v) isPasswordVisible.value = false
      },
    )

    const renderAddonBefore = () => {
      if (!hasAddonBefore.value) return null
      const slotContent = slots.prepend?.()
      return <div class={[ns.e('prepend'), props.ui?.prepend]}>{slotContent ?? <span>{props.prepend}</span>}</div>
    }

    const renderAddonAfter = () => {
      if (!hasAddonAfter.value) return null
      const slotContent = slots.append?.()
      return <div class={[ns.e('append'), props.ui?.append]}>{slotContent ?? <span>{props.append}</span>}</div>
    }

    const renderSuffix = () => {
      const isInteractive = !props.disabled && !props.readonly
      const hasClear = isInteractive && props.clearable && !!inputValue.value
      const hasPasswordToggle = isInteractive && showPasswordVisible.value
      const hasSuffixSlot = !!slots.suffix
      const hasCount = showCountEnabled.value

      if (!hasClear && !hasPasswordToggle && !hasSuffixSlot && !hasCount) return null

      return (
        <div class={[ns.e('suffix'), props.ui?.suffix]}>
          {hasClear && (
            <button
              type="button"
              class={[ns.e('clear'), props.ui?.clear]}
              aria-label="清除输入"
              onMousedown={(event: MouseEvent) => event.preventDefault()}
              onClick={clearInput}
            >
              <CloseCircle size={14} aria-hidden="true" />
            </button>
          )}
          {hasPasswordToggle && (
            <i
              role="button"
              tabindex={0}
              aria-label={isPasswordVisible.value ? '隐藏密码' : '显示密码'}
              aria-pressed={isPasswordVisible.value ? 'true' : 'false'}
              class={isPasswordVisible.value ? ns.e('password-visible') : ns.e('password-hidden')}
              onClick={togglePasswordVisible}
              onKeydown={(e: KeyboardEvent) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  // Space 默认会滚动页面，阻止它；Enter/Space 触发与 onClick 一致的切换逻辑
                  e.preventDefault()
                  togglePasswordVisible()
                }
              }}
            >
              {isPasswordVisible.value ? <EyeOff /> : <Eye />}
            </i>
          )}
          {hasSuffixSlot && slots.suffix!()}
          {hasCount && <span class={[ns.e('count'), props.ui?.count]}>{countText.value}</span>}
        </div>
      )
    }

    const getInputAttrs = () => {
      const { class: _class, style: _style, 'aria-describedby': describedBy, ...nativeAttrs } = attrs
      const descriptionIds = [describedBy, formItem?.messageId?.value]
        .filter((value): value is string => typeof value === 'string' && value.length > 0)
        .flatMap((value) => value.split(/\s+/))
      const ariaDescribedBy = [...new Set(descriptionIds)].join(' ') || undefined

      return {
        ...nativeAttrs,
        ref: inputRef,
        class: [inputClass.value, props.classNames?.input, props.ui?.input],
        style: props.styles?.input,
        placeholder: props.placeholder,
        disabled: props.disabled,
        readonly: props.readonly,
        maxlength: props.maxLength,
        value: inputValue.value,
        'aria-invalid': mergedStatus.value === 'error' ? true : undefined,
        'aria-describedby': ariaDescribedBy,
        'aria-disabled': props.disabled ? true : undefined,
        'aria-readonly': props.readonly ? true : undefined,
        ...composition.events,
        onChange: handleChange,
        onFocus: handleFocus,
        onBlur: handleBlur,
        onKeydown: handleKeydown,
      }
    }

    return () => {
      const prependContent = renderAddonBefore()
      const appendContent = renderAddonAfter()

      const inputElement = <input {...getInputAttrs()} type={currentType.value} />

      const mainContent = (
        <>
          {slots.prefix && <div class={[ns.e('prefix'), props.ui?.prefix]}>{slots.prefix()}</div>}
          {inputElement}
          {renderSuffix()}
        </>
      )

      if (prependContent || appendContent) {
        return (
          <div
            class={[getBaseClass.value, props.classNames?.root, props.ui?.root, attrs.class]}
            data-unstyled={props.unstyled || undefined}
            style={[props.styles?.root, attrs.style]}
          >
            {prependContent}
            <div
              class={[getWrapperClass.value, props.classNames?.wrapper, props.ui?.wrapper]}
              style={props.styles?.wrapper}
            >
              {mainContent}
            </div>
            {appendContent}
          </div>
        )
      }

      const combinedClass = {
        ...getBaseClass.value,
        ...getWrapperClass.value,
      }
      return (
        <div
          class={[
            combinedClass,
            props.classNames?.root,
            props.ui?.root,
            props.classNames?.wrapper,
            props.ui?.wrapper,
            attrs.class,
          ]}
          data-unstyled={props.unstyled || undefined}
          style={[props.styles?.root, props.styles?.wrapper, attrs.style] as any}
        >
          {mainContent}
        </div>
      )
    }
  },
})
