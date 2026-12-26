import type { InputSize } from '../src/input-types'
import { mount, shallowMount } from '@vue/test-utils'
import { ref } from 'vue'
import { describe, expect, it, vi } from 'vite-plus/test'
import { formItemInjectionKey } from '../../form/src/form-types'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { CcInput } from '../index'

const ns = useNamespace('input', true)
const baseClass = ns.b()
const _wrapperClass = ns.e('wrapper')
function getSizeClass(type: InputSize) {
  return ns.em('wrapper', type)
}

// 测试辅助函数
function createWrapper(props = {}) {
  return mount(CcInput, { props })
}

function createShallowWrapper(props = {}) {
  return shallowMount(CcInput, { props })
}

describe('input', () => {
  it('dom', () => {
    const wrapper = createShallowWrapper({ modelValue: 'test' })
    expect(wrapper.find(baseClass).exists()).toBeTruthy()
    expect(wrapper.find('input').exists()).toBeTruthy()
    wrapper.unmount()
  })

  it('type', async () => {
    const wrapper = createShallowWrapper({ type: 'text' })
    expect(wrapper.find('input').attributes('type')).toBe('text')

    await wrapper.setProps({ type: 'password' })
    expect(wrapper.find('input').attributes('type')).toBe('password')
  })

  it('size', async () => {
    const wrapper = createShallowWrapper({ size: 'small' })
    expect(wrapper.find(getSizeClass('small')).exists()).toBeTruthy()

    await wrapper.setProps({ size: 'large' })
    expect(wrapper.find(getSizeClass('large')).exists()).toBeTruthy()
  })

  it('placeholder', async () => {
    const wrapper = createShallowWrapper({ placeholder: '请输入内容' })
    expect(wrapper.find('input').attributes('placeholder')).toBe('请输入内容')
  })

  it('forwards native attributes to the input while keeping class and style on the root', () => {
    const wrapper = mount(CcInput, {
      attrs: {
        id: 'account-input',
        name: 'account',
        autocomplete: 'username',
        class: 'custom-root',
        style: 'width: 240px',
      },
    })
    const input = wrapper.find('input')

    expect(input.attributes('id')).toBe('account-input')
    expect(input.attributes('name')).toBe('account')
    expect(input.attributes('autocomplete')).toBe('username')
    expect(input.classes()).not.toContain('custom-root')
    expect(wrapper.classes()).toContain('custom-root')
    expect(wrapper.attributes('style')).toContain('width: 240px')
    wrapper.unmount()
  })

  it('disabled', async () => {
    const wrapper = createShallowWrapper({ disabled: true })
    const disabledClass = ns.m('disabled').substring(1)
    expect(wrapper.find('input').classes()).toContain(disabledClass)
    expect(wrapper.find('input').attributes('disabled')).toBe('')
  })

  it('readonly', async () => {
    const wrapper = createShallowWrapper({ readonly: true })
    expect(wrapper.find('input').attributes('readonly')).toBe('')
  })

  it('clearable', async () => {
    const wrapper = createShallowWrapper({ clearable: true, modelValue: 'test' })
    expect(wrapper.find(ns.e('clear')).exists()).toBeTruthy()
    expect(wrapper.find(ns.e('clear')).element.tagName).toBe('BUTTON')
    expect(wrapper.find(ns.e('clear')).attributes('aria-label')).toBe('清除输入')
    expect(wrapper.find(ns.e('clear')).text()).toBe('×')
    expect(wrapper.find(`${ns.e('clear')} [aria-hidden="true"]`).exists()).toBe(true)
  })

  it('prevents clear-button mousedown from stealing input focus', () => {
    const wrapper = mount(CcInput, { props: { clearable: true, modelValue: 'test' }, attachTo: document.body })
    const input = wrapper.find('input').element as HTMLInputElement
    const clear = wrapper.find(ns.e('clear')).element
    input.focus()
    const event = new MouseEvent('mousedown', { bubbles: true, cancelable: true })

    clear.dispatchEvent(event)

    expect(event.defaultPrevented).toBe(true)
    expect(document.activeElement).toBe(input)
    expect(wrapper.emitted('blur')).toBeUndefined()
    wrapper.unmount()
  })

  it('prepend', async () => {
    const wrapper = createShallowWrapper({ prepend: 'http://' })
    expect(wrapper.find(ns.e('prepend')).exists()).toBeTruthy()
    expect(wrapper.find(ns.e('prepend')).text()).toBe('http://')
  })

  it('append', async () => {
    const wrapper = createShallowWrapper({ append: '.com' })
    expect(wrapper.find(ns.e('append')).exists()).toBeTruthy()
    expect(wrapper.find(ns.e('append')).text()).toBe('.com')
  })

  it('emits input event when input value changes', async () => {
    const handleInput = vi.fn()
    const wrapper = createWrapper({ onInput: handleInput })
    const input = wrapper.find('input')
    await input.setValue('test')
    expect(handleInput).toBeCalled()
    wrapper.unmount()
  })

  it('emits change event when input value changes and loses focus', async () => {
    const handleChange = vi.fn()
    const wrapper = createWrapper({ onChange: handleChange })
    const input = wrapper.find('input')
    await input.setValue('test')
    await input.trigger('change')
    expect(handleChange).toBeCalled()
    wrapper.unmount()
  })

  it('emits focus and blur events', async () => {
    const handleFocus = vi.fn()
    const handleBlur = vi.fn()
    const wrapper = createWrapper({ onFocus: handleFocus, onBlur: handleBlur })
    const input = wrapper.find('input')
    await input.trigger('focus')
    expect(handleFocus).toBeCalled()
    await input.trigger('blur')
    expect(handleBlur).toBeCalled()
    wrapper.unmount()
  })

  it('clears input value when clear icon is clicked', async () => {
    const handleClear = vi.fn()
    const wrapper = createWrapper({
      clearable: true,
      modelValue: 'test',
      onClear: handleClear,
    })
    const clearIcon = wrapper.find(ns.e('clear'))
    await clearIcon.trigger('click')
    expect(handleClear).toBeCalled()
    expect(wrapper.find('input').element.value).toBe('')
    wrapper.unmount()
  })

  it('toggles password visibility when showPassword is true', async () => {
    const wrapper = createWrapper({
      type: 'password',
      showPassword: true,
      modelValue: 'test',
    })

    expect(wrapper.find(ns.e('password-hidden')).exists()).toBeTruthy()

    const passwordIcon = wrapper.find(ns.e('password-hidden'))
    await passwordIcon.trigger('click')
    expect(wrapper.find(ns.e('password-visible')).exists()).toBeTruthy()

    const passwordIcon2 = wrapper.find(ns.e('password-visible'))
    await passwordIcon2.trigger('click')
    expect(wrapper.find(ns.e('password-hidden')).exists()).toBeTruthy()

    wrapper.unmount()
  })

  describe('prepend / append slot', () => {
    it('prepend slot 覆盖 prop', () => {
      const wrapper = mount(CcInput, {
        props: { prepend: 'fallback' },
        slots: { prepend: '<i class="custom-icon">@</i>' },
      })
      const prepend = wrapper.find(ns.e('prepend'))
      expect(prepend.find('.custom-icon').exists()).toBe(true)
      expect(prepend.text()).not.toContain('fallback')
      wrapper.unmount()
    })

    it('append slot 覆盖 prop', () => {
      const wrapper = mount(CcInput, {
        slots: { append: '<i class="suffix-icon">$</i>' },
      })
      expect(wrapper.find(ns.e('append')).find('.suffix-icon').exists()).toBe(true)
      wrapper.unmount()
    })
  })

  describe('prefix / suffix slot', () => {
    it('prefix slot 渲染', () => {
      const wrapper = mount(CcInput, {
        slots: { prefix: '<i class="user-icon"></i>' },
      })
      expect(wrapper.find(ns.e('prefix')).find('.user-icon').exists()).toBe(true)
      wrapper.unmount()
    })

    it('suffix slot 渲染', () => {
      const wrapper = mount(CcInput, {
        slots: { suffix: '<i class="eye-icon"></i>' },
      })
      expect(wrapper.find(ns.e('suffix')).find('.eye-icon').exists()).toBe(true)
      wrapper.unmount()
    })
  })

  describe('showCount / maxLength', () => {
    it('showCount=true 显示字符计数', () => {
      const wrapper = mount(CcInput, { props: { showCount: true, modelValue: 'hello' } })
      expect(wrapper.find(ns.e('count')).text()).toBe('5')
      wrapper.unmount()
    })

    it('showCount=true 配合 maxLength 显示 x / max', () => {
      const wrapper = mount(CcInput, {
        props: { showCount: true, maxLength: 10, modelValue: 'hi' },
      })
      expect(wrapper.find(ns.e('count')).text()).toBe('2 / 10')
      wrapper.unmount()
    })

    it('showCount={ formatter } 自定义格式', () => {
      const wrapper = mount(CcInput, {
        props: {
          showCount: { formatter: ({ count, maxLength }) => `${count}字 / 上限 ${maxLength}` },
          maxLength: 50,
          modelValue: 'abc',
        },
      })
      expect(wrapper.find(ns.e('count')).text()).toBe('3字 / 上限 50')
      wrapper.unmount()
    })

    it('maxLength 透传到原生 maxlength', () => {
      const wrapper = mount(CcInput, { props: { maxLength: 8 } })
      expect(wrapper.find('input').attributes('maxlength')).toBe('8')
      wrapper.unmount()
    })
  })

  describe('status', () => {
    it('status="error" 加 --status-error 类', () => {
      const wrapper = mount(CcInput, { props: { status: 'error' } })
      expect(wrapper.find(ns.m('status-error')).exists()).toBe(true)
      wrapper.unmount()
    })

    it('status="warning" 加 --status-warning 类', () => {
      const wrapper = mount(CcInput, { props: { status: 'warning' } })
      expect(wrapper.find(ns.m('status-warning')).exists()).toBe(true)
      wrapper.unmount()
    })

    it('inherits validateStatus from injected FormItem context', () => {
      const validateStatus = ref<'' | 'error'>('error')
      const wrapper = mount(CcInput, {
        global: {
          provide: {
            [formItemInjectionKey as symbol]: {
              validateStatus,
              isInsideForm: true,
              validate: vi.fn(async () => true),
            },
          },
        },
      })
      expect(wrapper.find(ns.m('status-error')).exists()).toBe(true)
      wrapper.unmount()
    })

    it('显式 status prop 优先于 Form 注入的 validateStatus', () => {
      const validateStatus = ref<'' | 'error'>('error')
      const wrapper = mount(CcInput, {
        props: { status: 'warning' },
        global: {
          provide: {
            [formItemInjectionKey as symbol]: {
              validateStatus,
              isInsideForm: true,
              validate: vi.fn(async () => true),
            },
          },
        },
      })
      expect(wrapper.find(ns.m('status-warning')).exists()).toBe(true)
      expect(wrapper.find(ns.m('status-error')).exists()).toBe(false)
      wrapper.unmount()
    })

    it('triggers FormItem.validate on input change and on blur', async () => {
      const onValidate = vi.fn(async () => true)
      const wrapper = mount(CcInput, {
        global: {
          provide: {
            [formItemInjectionKey as symbol]: {
              validateStatus: ref(''),
              isInsideForm: true,
              validate: onValidate,
            },
          },
        },
      })
      await wrapper.find('input').setValue('hello')
      expect(onValidate).toHaveBeenCalledWith('change')
      await wrapper.find('input').trigger('blur')
      expect(onValidate).toHaveBeenCalledWith('blur')
      wrapper.unmount()
    })
  })

  describe('variant（v5.13+：outlined / filled / borderless / underlined）', () => {
    it('默认 variant 为 outlined', () => {
      const wrapper = mount(CcInput)
      expect(wrapper.find(ns.m('variant-outlined')).exists()).toBe(true)
      wrapper.unmount()
    })

    it('variant="filled" 加 --variant-filled 类', () => {
      const wrapper = mount(CcInput, { props: { variant: 'filled' } })
      expect(wrapper.find(ns.m('variant-filled')).exists()).toBe(true)
      wrapper.unmount()
    })

    it('variant="borderless" 加 --variant-borderless 类', () => {
      const wrapper = mount(CcInput, { props: { variant: 'borderless' } })
      expect(wrapper.find(ns.m('variant-borderless')).exists()).toBe(true)
      wrapper.unmount()
    })

    it('variant="underlined" 加 --variant-underlined 类', () => {
      const wrapper = mount(CcInput, { props: { variant: 'underlined' } })
      expect(wrapper.find(ns.m('variant-underlined')).exists()).toBe(true)
      wrapper.unmount()
    })
  })

  describe('press-enter 事件', () => {
    it('回车键触发 press-enter', async () => {
      const wrapper = mount(CcInput)
      await wrapper.find('input').trigger('keydown', { key: 'Enter' })
      expect(wrapper.emitted('press-enter')).toBeTruthy()
      wrapper.unmount()
    })

    it('非回车键不触发 press-enter', async () => {
      const wrapper = mount(CcInput)
      await wrapper.find('input').trigger('keydown', { key: 'a' })
      expect(wrapper.emitted('press-enter')).toBeUndefined()
      wrapper.unmount()
    })
  })

  describe('defaultValue 非受控', () => {
    it('未传 modelValue 时 defaultValue 作为初值', () => {
      const wrapper = mount(CcInput, { props: { defaultValue: 'preset' } })
      expect((wrapper.find('input').element as HTMLInputElement).value).toBe('preset')
      wrapper.unmount()
    })

    it('显式 modelValue 优先于 defaultValue', () => {
      const wrapper = mount(CcInput, { props: { modelValue: 'real', defaultValue: 'preset' } })
      expect((wrapper.find('input').element as HTMLInputElement).value).toBe('real')
      wrapper.unmount()
    })

    it('显式空 modelValue 也优先于 defaultValue', () => {
      const wrapper = mount(CcInput, { props: { modelValue: '', defaultValue: 'preset' } })
      expect((wrapper.find('input').element as HTMLInputElement).value).toBe('')
      wrapper.unmount()
    })

    it('运行时新增显式空 modelValue 会接管 defaultValue', async () => {
      const wrapper = mount(CcInput, { props: { defaultValue: 'preset' } })
      expect((wrapper.find('input').element as HTMLInputElement).value).toBe('preset')

      await wrapper.setProps({ modelValue: '' })

      expect((wrapper.find('input').element as HTMLInputElement).value).toBe('')
      wrapper.unmount()
    })
  })

  describe('M-A2 classNames / styles 钩子', () => {
    it('classNames.root 注入到根节点', () => {
      const wrapper = mount(CcInput, {
        props: { classNames: { root: 'my-root' } },
      })
      expect(wrapper.classes()).toContain('my-root')
      wrapper.unmount()
    })

    it('styles.root 注入到根节点 style', () => {
      const wrapper = mount(CcInput, {
        props: { styles: { root: { color: 'red' } } },
      })
      expect(wrapper.attributes('style') || '').toContain('color: red')
      wrapper.unmount()
    })
  })

  describe('XL-4 ARIA', () => {
    it('status="error" 时 input 加 aria-invalid', () => {
      const w = mount(CcInput, { props: { status: 'error' } })
      expect(w.find('input').attributes('aria-invalid')).toBe('true')
      w.unmount()
    })

    it('disabled / readonly 时 input 加 aria-disabled / aria-readonly', () => {
      const w = mount(CcInput, { props: { disabled: true, readonly: true } })
      const inp = w.find('input')
      expect(inp.attributes('aria-disabled')).toBe('true')
      expect(inp.attributes('aria-readonly')).toBe('true')
      w.unmount()
    })
  })
})

it('候选词确认前不提交草稿，确认键不触发提交', async () => {
  const wrapper = mount(CcInput)
  const field = wrapper.get('input')
  await field.trigger('compositionstart')
  field.element.value = 'han'
  await field.trigger('input')
  await field.trigger('keydown', { key: 'Enter' })
  expect(wrapper.emitted('press-enter')).toBeUndefined()
  expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  field.element.value = '汉'
  await field.trigger('compositionend')
  await field.trigger('input')
  expect(wrapper.emitted('update:modelValue')).toEqual([['汉']])
})

it('保留外部 class，并支持独立定制根节点和编辑区域', () => {
  const wrapper = mount(CcInput, {
    attrs: { class: 'custom' },
    props: { size: 'xl', unstyled: true, ui: { root: 'shell', input: 'editor' } },
  })
  expect(wrapper.classes()).toEqual(expect.arrayContaining(['custom', 'shell']))
  expect(wrapper.attributes('data-unstyled')).toBeDefined()
  expect(wrapper.find('input.editor').exists()).toBe(true)
})
