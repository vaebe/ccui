import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vite-plus/test'
import { CcIcon } from '../index'
import { CONFIG_INJECT_KEY } from '../../config-provider/src/config-provider-types'
import { useNamespace } from '../../shared/hooks/use-namespace'

const ns = useNamespace('icon', true)

describe('icon', () => {
  it('resolves built-ins in both name formats and ignores unknown or external names', async () => {
    const wrapper = mount(CcIcon, { props: { name: 'FileText' } })
    const shape = wrapper.get('svg').html()
    await wrapper.setProps({ name: 'file-text' })
    expect(wrapper.get('svg').html()).toBe(shape)
    for (const name of ['mdi:home', 'unknown', 'constructor']) {
      await wrapper.setProps({ name })
      expect(wrapper.find('svg, i').exists()).toBe(false)
    }
  })
  it('renders built-in icon by name', () => {
    const wrapper = mount(CcIcon, {
      props: { name: 'search' },
    })

    expect(wrapper.find('svg').exists()).toBe(true)
    expect(wrapper.find(ns.b()).exists()).toBe(true)
  })

  it('applies size, color and rotate styles', () => {
    const wrapper = mount(CcIcon, {
      props: {
        size: 20,
        color: '#1677ff',
        rotate: 90,
      },
      slots: {
        default: '<svg viewBox="0 0 24 24" />',
      },
    })

    expect(wrapper.attributes('style')).toContain('font-size: 20px')
    expect(wrapper.attributes('style')).toContain('color: rgb(22, 119, 255)')
    expect(wrapper.attributes('style')).toContain('--ccui-icon-rotate: 90deg')
  })

  it('supports spin class', () => {
    const wrapper = mount(CcIcon, {
      props: { spin: true },
      slots: {
        default: '<svg viewBox="0 0 24 24" />',
      },
    })

    expect(wrapper.classes()).toContain(ns.m('spin').substring(1))
  })

  it('resolves size preset small to 14px', () => {
    const wrapper = mount(CcIcon, {
      props: { size: 'small' },
      slots: { default: '<svg viewBox="0 0 24 24" />' },
    })

    expect(wrapper.attributes('style')).toContain('font-size: 14px')
  })

  it('resolves size preset large to 20px', () => {
    const wrapper = mount(CcIcon, {
      props: { size: 'large' },
      slots: { default: '<svg viewBox="0 0 24 24" />' },
    })

    expect(wrapper.attributes('style')).toContain('font-size: 20px')
  })

  it('does not set inline font-size for size="default" so parent cascades', () => {
    const wrapper = mount(CcIcon, {
      props: { size: 'default' },
      slots: { default: '<svg viewBox="0 0 24 24" />' },
    })

    expect(wrapper.attributes('style') ?? '').not.toContain('font-size')
  })

  it('passes through CSS unit string size like 1.5em', () => {
    const wrapper = mount(CcIcon, {
      props: { size: '1.5em' },
      slots: { default: '<svg viewBox="0 0 24 24" />' },
    })

    expect(wrapper.attributes('style')).toContain('font-size: 1.5em')
  })

  it('clickable adds button semantics, tabindex, and emits click', async () => {
    const onClick = vi.fn()
    const wrapper = mount(CcIcon, {
      props: { name: 'Home', clickable: true, onClick },
    })

    expect(wrapper.attributes('role')).toBe('button')
    expect(wrapper.attributes('tabindex')).toBe('0')
    expect(wrapper.classes()).toContain(ns.m('clickable').substring(1))

    await wrapper.trigger('click')
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('clickable activates on Enter and Space via keyboard', async () => {
    const onClick = vi.fn()
    const wrapper = mount(CcIcon, {
      props: { name: 'Home', clickable: true, onClick },
      attachTo: document.body,
    })

    await wrapper.trigger('keydown', { key: 'Enter' })
    expect(onClick).toHaveBeenCalledTimes(1)

    await wrapper.trigger('keydown', { key: ' ' })
    expect(onClick).toHaveBeenCalledTimes(2)

    await wrapper.trigger('keydown', { key: 'Tab' })
    expect(onClick).toHaveBeenCalledTimes(2)
  })

  it('non-clickable icon does not pick up button role or tabindex', () => {
    const wrapper = mount(CcIcon, {
      props: { name: 'Home' },
    })
    expect(wrapper.attributes('role')).toBeUndefined()
    expect(wrapper.attributes('tabindex')).toBeUndefined()
  })

  it('spinDirection="ccw" applies the spin-ccw modifier class', () => {
    const wrapper = mount(CcIcon, {
      props: { spin: true, spinDirection: 'ccw' },
      slots: { default: '<svg viewBox="0 0 24 24" />' },
    })
    expect(wrapper.classes()).toContain(ns.m('spin').substring(1))
    expect(wrapper.classes()).toContain(ns.m('spin-ccw').substring(1))
  })

  it('spinDirection="cw" (default) does not apply the spin-ccw class', () => {
    const wrapper = mount(CcIcon, {
      props: { spin: true },
      slots: { default: '<svg viewBox="0 0 24 24" />' },
    })
    expect(wrapper.classes()).not.toContain(ns.m('spin-ccw').substring(1))
  })

  it('reads default componentSize from ConfigProvider context', () => {
    const wrapper = mount(CcIcon, {
      props: {},
      slots: { default: '<svg viewBox="0 0 24 24" />' },
      global: {
        provide: {
          [CONFIG_INJECT_KEY as symbol]: {
            prefixCls: 'ccui',
            componentSize: 'small',
            locale: undefined,
            direction: 'ltr',
            theme: undefined,
            iconPrefixCls: 'ccui-icon',
          },
        },
      },
    })
    expect(wrapper.attributes('style')).toContain('font-size: 14px')
  })

  it('explicit size prop overrides ConfigProvider componentSize', () => {
    const wrapper = mount(CcIcon, {
      props: { size: 24 },
      slots: { default: '<svg viewBox="0 0 24 24" />' },
      global: {
        provide: {
          [CONFIG_INJECT_KEY as symbol]: {
            prefixCls: 'ccui',
            componentSize: 'small',
            locale: undefined,
            direction: 'ltr',
            theme: undefined,
            iconPrefixCls: 'ccui-icon',
          },
        },
      },
    })
    expect(wrapper.attributes('style')).toContain('font-size: 24px')
  })

  it('loading state replaces content with spinner SVG and sets aria-busy', () => {
    const wrapper = mount(CcIcon, {
      props: { name: 'search', loading: true },
    })

    expect(wrapper.classes()).toContain(ns.m('loading').substring(1))
    expect(wrapper.classes()).toContain(ns.m('spin').substring(1))
    expect(wrapper.attributes('aria-busy')).toBe('true')
    expect(wrapper.find(ns.e('loading-spinner')).exists()).toBe(true)
  })

  it('disabled clickable icon blocks click and keyboard activation', async () => {
    const onClick = vi.fn()
    const wrapper = mount(CcIcon, {
      props: { name: 'Home', clickable: true, disabled: true, onClick },
    })

    expect(wrapper.classes()).toContain(ns.m('disabled').substring(1))
    expect(wrapper.attributes('aria-disabled')).toBe('true')
    expect(wrapper.attributes('tabindex')).toBe('-1')

    await wrapper.trigger('click')
    expect(onClick).not.toHaveBeenCalled()

    await wrapper.trigger('keydown', { key: 'Enter' })
    await wrapper.trigger('keydown', { key: ' ' })
    expect(onClick).not.toHaveBeenCalled()
  })

  it('disabled does not apply when not clickable', () => {
    const wrapper = mount(CcIcon, {
      props: { name: 'Home', disabled: true },
    })
    expect(wrapper.classes()).not.toContain(ns.m('disabled').substring(1))
    expect(wrapper.attributes('aria-disabled')).toBeUndefined()
  })

  it('loading state still spins counter-clockwise when spinDirection=ccw', () => {
    const wrapper = mount(CcIcon, {
      props: { loading: true, spinDirection: 'ccw' },
      slots: { default: '<svg viewBox="0 0 24 24" />' },
    })
    expect(wrapper.classes()).toContain(ns.m('spin-ccw').substring(1))
  })

  it('attaches role="img" and aria-label when title or ariaLabel is provided', () => {
    const titled = mount(CcIcon, {
      props: { title: 'home' },
      slots: { default: '<svg viewBox="0 0 24 24" />' },
    })
    const labelled = mount(CcIcon, {
      props: { ariaLabel: 'menu' },
      slots: { default: '<svg viewBox="0 0 24 24" />' },
    })
    const decorative = mount(CcIcon, {
      slots: { default: '<svg viewBox="0 0 24 24" />' },
    })

    expect(titled.attributes('role')).toBe('img')
    expect(titled.attributes('aria-label')).toBe('home')
    expect(labelled.attributes('role')).toBe('img')
    expect(labelled.attributes('aria-label')).toBe('menu')
    expect(decorative.attributes('aria-hidden')).toBe('true')
  })

  it('preserves native aria-label/title attrs and derives image semantics', () => {
    const wrapper = mount(CcIcon, {
      attrs: { 'aria-label': 'native label', title: 'native title', 'data-testid': 'icon' },
      slots: { default: '<svg viewBox="0 0 24 24" />' },
    })

    expect(wrapper.attributes('role')).toBe('img')
    expect(wrapper.attributes('aria-label')).toBe('native label')
    expect(wrapper.attributes('title')).toBe('native title')
    expect(wrapper.attributes('data-testid')).toBe('icon')
    expect(wrapper.attributes('aria-hidden')).toBeUndefined()
  })
})
