import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { CcAlert } from '../index'

const ns = useNamespace('alert', true)

describe('alert', () => {
  it('renders message and type modifier', () => {
    const wrapper = mount(CcAlert, { props: { type: 'success', message: 'ok' } })
    expect(wrapper.find(ns.m('success')).exists()).toBe(true)
    expect(wrapper.text()).toContain('ok')
  })

  it('renders description and toggles modifier', () => {
    const wrapper = mount(CcAlert, {
      props: { message: 'm', description: 'd' },
    })
    expect(wrapper.find(ns.m('with-description')).exists()).toBe(true)
    expect(wrapper.text()).toContain('d')
  })

  it('shows icon when showIcon', () => {
    const wrapper = mount(CcAlert, { props: { type: 'info', message: 'm', showIcon: true } })
    expect(wrapper.find(ns.e('icon')).exists()).toBe(true)
  })

  it('emits close and unmounts', async () => {
    const wrapper = mount(CcAlert, { props: { message: 'm', closable: true } })
    await wrapper.find(ns.e('close')).trigger('click')
    expect(wrapper.emitted('close')).toBeTruthy()
    expect(wrapper.find(ns.b()).exists()).toBe(false)
  })

  it('renders default slot content and keeps the close icon decorative', () => {
    const wrapper = mount(CcAlert, {
      props: { message: 'm', closable: true, showIcon: true },
      slots: { default: '<ul><li>error detail</li></ul>' },
    })
    expect(wrapper.find('li').text()).toBe('error detail')
    expect(wrapper.findAll('svg').every((icon) => icon.element.closest('[aria-hidden="true"]'))).toBe(true)
  })

  it('forwards ordinary root attributes without replacing the alert role', () => {
    const wrapper = mount(CcAlert, {
      props: { message: 'm' },
      attrs: { id: 'billing-alert', 'data-source': 'checkout', role: 'status' },
    })
    expect(wrapper.attributes('id')).toBe('billing-alert')
    expect(wrapper.attributes('data-source')).toBe('checkout')
    expect(wrapper.attributes('role')).toBe('alert')
  })

  describe('M-A2 classNames / styles 钩子', () => {
    it('classNames.root 注入到根节点', () => {
      const wrapper = mount(CcAlert, {
        props: { message: 'm', classNames: { root: 'my-root' } },
      })
      expect(wrapper.find('.ccui-alert').classes()).toContain('my-root')
    })

    it('styles.root 注入到根节点 style', () => {
      const wrapper = mount(CcAlert, {
        props: { message: 'm', styles: { root: { color: 'red' } } },
      })
      expect(wrapper.find('.ccui-alert').attributes('style') || '').toContain('red')
    })
  })
})
