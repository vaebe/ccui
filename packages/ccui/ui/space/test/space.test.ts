import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { Comment, h } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { CcSpace } from '../index'

const ns = useNamespace('space', true)

describe('space', () => {
  it('renders horizontal by default', () => {
    const wrapper = mount(CcSpace, { slots: { default: '<span>a</span><span>b</span>' } })
    expect(wrapper.find(ns.m('horizontal')).exists()).toBe(true)
  })

  it('renders vertical direction', () => {
    const wrapper = mount(CcSpace, {
      props: { direction: 'vertical' },
      slots: { default: '<span>a</span><span>b</span>' },
    })
    expect(wrapper.find(ns.m('vertical')).exists()).toBe(true)
  })

  it('applies size as number', () => {
    const wrapper = mount(CcSpace, { props: { size: 20 }, slots: { default: '<span>a</span>' } })
    const style = wrapper.find(ns.b()).attributes('style') ?? ''
    expect(style).toContain('20px')
  })

  it('renders split slot between items', () => {
    const wrapper = mount(CcSpace, {
      slots: {
        default: '<span>a</span><span>b</span><span>c</span>',
        split: '|',
      },
    })
    const splits = wrapper.findAll(ns.e('split'))
    expect(splits.length).toBe(2)
  })

  it('applies align and wrap modifiers', () => {
    const wrapper = mount(CcSpace, {
      props: {
        align: 'center',
        wrap: true,
      },
      slots: { default: '<span>a</span><span>b</span>' },
    })

    expect(wrapper.find(ns.m('align-center')).exists()).toBe(true)
    expect(wrapper.find(ns.m('wrap')).exists()).toBe(true)
  })

  it('applies tuple size as column and row gaps', () => {
    const wrapper = mount(CcSpace, {
      props: { size: [8, 16] },
      slots: { default: '<span>a</span>' },
    })
    const style = wrapper.find(ns.b()).attributes('style') ?? ''

    expect(style).toContain('column-gap: 8px')
    expect(style).toContain('row-gap: 16px')
  })

  it('uses split prop and filters comment children', () => {
    const wrapper = mount(CcSpace, {
      props: { split: '/' },
      slots: {
        default: () => [h('span', 'a'), h(Comment), h('span', 'b')],
      },
    })

    expect(wrapper.findAll(ns.e('item')).length).toBe(2)
    expect(wrapper.find(ns.e('split')).text()).toBe('/')
  })

  it('forwards root attrs and normalizes invalid gaps', () => {
    const wrapper = mount(CcSpace, {
      attrs: { 'aria-label': 'actions', role: 'group', id: 'space-root' },
      props: { size: [-4, Number.NaN] },
      slots: { default: '<span>a</span>' },
    })

    expect(wrapper.attributes('aria-label')).toBe('actions')
    expect(wrapper.attributes('role')).toBe('group')
    expect(wrapper.attributes('id')).toBe('space-root')
    expect(wrapper.attributes('style')).toContain('column-gap: 0px')
    expect(wrapper.attributes('style')).toContain('row-gap: 0px')
  })
})
