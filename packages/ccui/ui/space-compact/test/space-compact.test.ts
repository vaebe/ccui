import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import { CcSpaceCompact } from '../index'

describe('space-compact', () => {
  it('默认渲染 div + horizontal modifier', () => {
    const wrapper = mount(CcSpaceCompact, {
      slots: { default: '<input /><input />' },
    })
    expect(wrapper.element.tagName).toBe('DIV')
    expect(wrapper.classes()).toContain('ccui-space-compact')
    expect(wrapper.classes()).toContain('ccui-space-compact--horizontal')
  })

  it('direction=vertical 应用 --vertical modifier', () => {
    const wrapper = mount(CcSpaceCompact, {
      props: { direction: 'vertical' },
      slots: { default: '<input /><input />' },
    })
    expect(wrapper.classes()).toContain('ccui-space-compact--vertical')
    expect(wrapper.classes()).not.toContain('ccui-space-compact--horizontal')
  })

  it('size large / small 应用 modifier class', () => {
    expect(mount(CcSpaceCompact, { props: { size: 'large' } }).classes()).toContain('ccui-space-compact--large')
    expect(mount(CcSpaceCompact, { props: { size: 'small' } }).classes()).toContain('ccui-space-compact--small')
  })

  it('size=middle（默认）不上 modifier', () => {
    const wrapper = mount(CcSpaceCompact)
    expect(wrapper.classes()).not.toContain('ccui-space-compact--middle')
  })

  it('block=true 应用 --block modifier', () => {
    const wrapper = mount(CcSpaceCompact, { props: { block: true } })
    expect(wrapper.classes()).toContain('ccui-space-compact--block')
  })

  it('default slot 子节点完整渲染', () => {
    const wrapper = mount(CcSpaceCompact, {
      slots: {
        default: '<input class="a" /><input class="b" /><input class="c" />',
      },
    })
    expect(wrapper.find('.a').exists()).toBe(true)
    expect(wrapper.find('.b').exists()).toBe(true)
    expect(wrapper.find('.c').exists()).toBe(true)
  })

  it('forwards root attrs for group semantics', () => {
    const wrapper = mount(CcSpaceCompact, {
      attrs: { 'aria-label': 'filters', role: 'group', id: 'compact-root' },
    })

    expect(wrapper.attributes('aria-label')).toBe('filters')
    expect(wrapper.attributes('role')).toBe('group')
    expect(wrapper.attributes('id')).toBe('compact-root')
  })

  it('passes size to child controls without overriding explicit child size', () => {
    const Probe = defineComponent({
      props: { size: String },
      setup(props) {
        return () => h('span', { class: 'probe-size' }, props.size)
      },
    })
    const wrapper = mount(CcSpaceCompact, {
      props: { size: 'large' },
      slots: { default: () => [h(Probe), h(Probe, { size: 'small' })] },
    })

    expect(wrapper.findAll('.probe-size').map((node) => node.text())).toEqual(['large', 'small'])
  })

  it('does not leak the component size prop onto native controls', () => {
    const wrapper = mount(CcSpaceCompact, {
      props: { size: 'large' },
      slots: { default: '<input class="native-control" />' },
    })

    expect(wrapper.find('.native-control').attributes('size')).toBeUndefined()
  })
})
