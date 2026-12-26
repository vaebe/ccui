import { mount, shallowMount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { describe, expect, it } from 'vite-plus/test'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { CcRate } from '../index'

const ns = useNamespace('rate', true)
const baseClass = ns.b()
const iconClass = ns.e('icon')

// 测试辅助函数
function createWrapper(props = {}, slots = {}) {
  return mount(CcRate, { props, slots })
}

function createShallowWrapper(props = {}) {
  return shallowMount(CcRate, { props })
}

describe('rate', () => {
  it('dom', async () => {
    const wrapper = createShallowWrapper()
    expect(wrapper.find(baseClass).exists()).toBeTruthy()
    wrapper.unmount()
  })

  it('props', async () => {
    const wrapper = createShallowWrapper({ count: 10 })
    expect(wrapper.findAll(iconClass).length).toBe(10)
    wrapper.unmount()
  })

  it('event', async () => {
    const wrapper = createShallowWrapper({ count: 10 })
    expect(wrapper.findAll(iconClass).length).toBe(10)

    const threeIcon = wrapper.findAll(iconClass)[2]
    await threeIcon.trigger('click')
    expect(wrapper.emitted('change')?.[0]).toEqual([3])
    wrapper.unmount()
  })

  it('renders correct number of icons based on count prop', () => {
    const wrapper = createWrapper({ count: 5 })
    expect(wrapper.findAll(iconClass).length).toBe(5)
  })

  it('applies correct width to icons based on modelValue', async () => {
    const wrapper = createWrapper({ modelValue: 3 })
    await wrapper.vm.$nextTick()

    const icons = wrapper.findAll(iconClass)
    expect(icons[0].find(ns.m('active')).attributes('style')).toContain('width: 100%')
    expect(icons[1].find(ns.m('active')).attributes('style')).toContain('width: 100%')
    expect(icons[2].find(ns.m('active')).attributes('style')).toContain('width: 100%')
    expect(icons[3].find(ns.m('active')).attributes('style')).toContain('width: 0%')
  })

  it('emits change and update:modelValue events when clicked', async () => {
    const wrapper = createWrapper({ count: 5 })
    const thirdIcon = wrapper.findAll(iconClass)[2]
    await thirdIcon.trigger('click')

    expect(wrapper.emitted('change')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('change')?.[0]).toEqual([3])
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([3])
  })

  it('does not emit events when readOnly is true', async () => {
    const wrapper = createWrapper({ readOnly: true, count: 5 })
    const thirdIcon = wrapper.findAll(iconClass)[2]
    await thirdIcon.trigger('click')

    expect(wrapper.emitted('change')).toBeFalsy()
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
  })

  it('applies custom color when provided', async () => {
    const wrapper = createWrapper({ modelValue: 3, color: '#ff0000' })
    await wrapper.vm.$nextTick()

    const activeIcon = wrapper.find(ns.m('active'))
    expect(activeIcon.attributes('style')).toContain('color: rgb(255, 0, 0)')
    expect(activeIcon.attributes('style')).toContain('#ff0000')
  })

  it('renders info slot when provided', () => {
    const wrapper = createWrapper(
      {},
      {
        info: '<div class="info-slot">Info Content</div>',
      },
    )

    expect(wrapper.find('.info-slot').exists()).toBe(true)
    expect(wrapper.find('.info-slot').text()).toBe('Info Content')
  })

  it('resets icon state on mouse leave', async () => {
    const wrapper = createWrapper({ modelValue: 3 })
    await wrapper.vm.$nextTick()

    const fifthIcon = wrapper.findAll(iconClass)[4]
    await fifthIcon.trigger('mousemove')

    const icons = wrapper.findAll(iconClass)
    expect(icons[4].find(ns.m('active')).attributes('style')).toContain('width: 100%')

    await wrapper.trigger('mouseleave')
    expect(icons[4].find(ns.m('active')).attributes('style')).toContain('width: 0%')
  })

  describe('XL-4 ARIA', () => {
    it('根加 role="radiogroup"，每颗星 role="radio" + aria-label / aria-checked', () => {
      const wrapper = createWrapper({ modelValue: 3 })
      expect(wrapper.attributes('role')).toBe('radiogroup')
      const icons = wrapper.findAll(iconClass)
      expect(icons.length).toBe(5)
      expect(icons[0].attributes('role')).toBe('radio')
      expect(icons[0].attributes('aria-label')).toBe('1 stars')
      expect(icons[0].attributes('aria-checked')).toBe('false')
      expect(icons[2].attributes('aria-checked')).toBe('true')
      expect(icons[3].attributes('aria-checked')).toBe('false')
    })

    it('readOnly 时根加 aria-readonly + 每颗星 aria-disabled', () => {
      const wrapper = createWrapper({ modelValue: 2, readOnly: true })
      expect(wrapper.attributes('aria-readonly')).toBe('true')
      expect(wrapper.attributes('tabindex')).toBe('0')
      const icons = wrapper.findAll(iconClass)
      expect(icons[0].attributes('aria-disabled')).toBe('true')
      expect(icons.every((icon) => icon.attributes('tabindex') === '-1')).toBe(true)
    })
  })

  it('supports keyboard selection and roving tabindex', async () => {
    const wrapper = mount(CcRate, { props: { count: 5, modelValue: 2 }, attachTo: document.body })
    const icons = wrapper.findAll(iconClass)
    expect(icons[1].attributes('tabindex')).toBe('0')
    ;(icons[1].element as HTMLElement).focus()
    await icons[1].trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([3])
    await nextTick()
    expect(document.activeElement).toBe(icons[2].element)
    await icons[2].trigger('keydown', { key: 'Home' })
    expect(wrapper.emitted('change')?.at(-1)).toEqual([1])
    await nextTick()
    expect(document.activeElement).toBe(icons[0].element)
  })

  it('forwards root attrs and exposes radio position metadata', () => {
    const wrapper = createWrapper({ 'data-testid': 'rate', 'aria-describedby': 'help' })
    expect(wrapper.attributes('data-testid')).toBe('rate')
    expect(wrapper.attributes('aria-describedby')).toBe('help')
    expect(wrapper.findAll(iconClass)[0].attributes('aria-setsize')).toBe('5')
    expect(wrapper.findAll(iconClass)[0].attributes('aria-posinset')).toBe('1')
  })
})

it('keeps disabled ratings inert and tracks a changed count when enabled', async () => {
  const wrapper = mount(CcRate, { props: { disabled: true, modelValue: 2 } })
  const current = wrapper.get('[aria-checked="true"]')
  await current.trigger('keydown', { key: 'End' })
  await current.trigger('click')
  expect(wrapper.emitted('change')).toBeUndefined()
  await wrapper.setProps({ disabled: false, count: 3 })
  await current.trigger('keydown', { key: 'End' })
  expect(wrapper.get('[aria-checked="true"]').attributes('aria-posinset')).toBe('3')
  expect(wrapper.findAll('[role="radio"]')).toHaveLength(3)
  wrapper.unmount()
})
