import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vite-plus/test'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { CcCard } from '../index'

const ns = useNamespace('card', true)

describe('card', () => {
  it('mount component', () => {
    const wrapper = mount(CcCard, {
      props: {
        shadow: 'hover',
      },
    })

    expect(wrapper).toBeTruthy()
  })

  it('card should have content', () => {
    const wrapper = mount(CcCard, {
      props: {
        shadow: 'hover',
      },
    })
    const container = wrapper.find(ns.b())
    expect(container.exists()).toBeTruthy()
  })

  it('card should have header', () => {
    const wrapper = mount(CcCard, {
      props: {
        shadow: 'hover',
        header: 'Test Header',
      },
    })
    const container = wrapper.find(ns.e('header'))
    expect(container.exists()).toBeTruthy()
  })

  it('renders default slot content', () => {
    const wrapper = mount(CcCard, {
      slots: {
        default: '<div class="content">CcCard Content</div>',
      },
    })

    expect(wrapper.find('.content').exists()).toBeTruthy()
    expect(wrapper.find('.content').text()).toBe('CcCard Content')
  })

  it('renders header slot content', () => {
    const wrapper = mount(CcCard, {
      slots: {
        header: '<div class="header">CcCard Header</div>',
      },
    })

    expect(wrapper.find('.header').exists()).toBeTruthy()
    expect(wrapper.find('.header').text()).toBe('CcCard Header')
  })

  it('applies correct shadow class based on props', () => {
    const wrapper = mount(CcCard, {
      props: {
        shadow: 'always',
      },
    })

    expect(wrapper.classes()).toContain('ccui-card')
    expect(wrapper.classes()).toContain('ccui-card--always-shadow')
  })

  it('applies body style when provided', () => {
    const wrapper = mount(CcCard, {
      props: {
        bodyStyle: {
          padding: '20px',
          backgroundColor: 'red',
        },
      },
      slots: {
        default: '<div>Content</div>',
      },
    })

    const body = wrapper.find(ns.e('body'))
    expect(body.attributes('style')).toContain('padding: 20px')
    expect(body.attributes('style')).toContain('background-color: red')
  })

  it('shows header when header prop is provided', () => {
    const wrapper = mount(CcCard, {
      props: {
        header: 'Header Text',
      },
    })

    expect(wrapper.find(ns.e('header')).exists()).toBeTruthy()
    expect(wrapper.find(ns.e('header')).text()).toBe('Header Text')
  })

  it('shows header when header slot is provided', () => {
    const wrapper = mount(CcCard, {
      slots: {
        header: '<div>Header Slot</div>',
      },
    })

    expect(wrapper.find(ns.e('header')).exists()).toBeTruthy()
    expect(wrapper.find(ns.e('header')).text()).toBe('Header Slot')
  })

  it('keeps header hidden when no header content exists', () => {
    const wrapper = mount(CcCard)
    const header = wrapper.find(ns.e('header'))

    expect(header.exists()).toBe(true)
    expect(header.isVisible()).toBe(false)
  })

  it('prefers header slot over header prop', () => {
    const wrapper = mount(CcCard, {
      props: {
        header: 'Prop Header',
      },
      slots: {
        header: '<span>Slot Header</span>',
      },
    })

    expect(wrapper.find(ns.e('header')).text()).toBe('Slot Header')
  })

  describe('M-A2 classNames / styles 钩子', () => {
    it('classNames.root 注入到根节点', () => {
      const wrapper = mount(CcCard, {
        props: { classNames: { root: 'my-root' } },
      })
      expect(wrapper.find('.ccui-card').classes()).toContain('my-root')
    })

    it('styles.root 注入到根节点 style', () => {
      const wrapper = mount(CcCard, {
        props: { styles: { root: { color: 'red' } } },
      })
      expect(wrapper.find('.ccui-card').attributes('style') || '').toContain('red')
    })
  })

  it('forwards native attributes to the root element', () => {
    const wrapper = mount(CcCard, { attrs: { id: 'orders', 'aria-label': '订单卡片' } })
    expect(wrapper.find('.ccui-card').attributes('id')).toBe('orders')
    expect(wrapper.find('.ccui-card').attributes('aria-label')).toBe('订单卡片')
  })
})
