import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { CcFlex } from '../index'

const ns = useNamespace('flex', true)

describe('flex', () => {
  it('renders div by default', () => {
    const wrapper = mount(CcFlex, { slots: { default: '<span>x</span>' } })
    expect(wrapper.element.tagName).toBe('DIV')
    expect(wrapper.find(ns.b()).exists()).toBe(true)
  })

  it('vertical direction sets column', () => {
    const wrapper = mount(CcFlex, { props: { vertical: true }, slots: { default: '<span>x</span>' } })
    const style = wrapper.attributes('style') ?? ''
    expect(style).toContain('flex-direction: column')
  })

  it('preset gap maps to value', () => {
    const wrapper = mount(CcFlex, { props: { gap: 'small' }, slots: { default: '<span>x</span>' } })
    const style = wrapper.attributes('style') ?? ''
    expect(style).toContain('gap: 8px')
  })

  it('numeric gap', () => {
    const wrapper = mount(CcFlex, { props: { gap: 12 }, slots: { default: '<span>x</span>' } })
    const style = wrapper.attributes('style') ?? ''
    expect(style).toContain('gap: 12px')
  })

  it('forwards root attrs and preserves component semantics', () => {
    const wrapper = mount(CcFlex, {
      attrs: { id: 'layout', 'aria-label': 'content layout', role: 'group' },
      props: { component: 'section' },
    })
    expect(wrapper.element.tagName).toBe('SECTION')
    expect(wrapper.attributes('id')).toBe('layout')
    expect(wrapper.attributes('aria-label')).toBe('content layout')
    expect(wrapper.attributes('role')).toBe('group')
  })
})
