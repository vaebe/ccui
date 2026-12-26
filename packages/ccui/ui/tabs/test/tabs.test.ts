import { mount, shallowMount } from '@vue/test-utils'
import { describe, expect, it } from 'vite-plus/test'
import { h, nextTick } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { Tab, Tabs } from '../index'

const ns = useNamespace('tabs', true)
const baseClass = ns.b()

describe('tabs', () => {
  it('dom', async () => {
    const wrapper = shallowMount(Tabs)

    expect(wrapper.find(baseClass).exists()).toBeTruthy()
    wrapper.unmount()
  })

  it('renders tabs with default slot content', () => {
    const wrapper = mount(Tabs, {
      slots: {
        default: '<div class="tab-content">Tab Content</div>',
      },
    })

    expect(wrapper.find('.tab-content').exists()).toBeTruthy()
  })

  it('renders tab components correctly', () => {
    const wrapper = mount(Tabs, {
      slots: {
        default: `
          <CTab name="tab1" label="Tab 1">
            <div class="content1">Content 1</div>
          </CTab>
          <CTab name="tab2" label="Tab 2">
            <div class="content2">Content 2</div>
          </CTab>
        `,
      },
      global: {
        components: {
          CTab: Tab,
        },
      },
    })

    // 验证tabs组件渲染
    expect(wrapper.find(baseClass).exists()).toBeTruthy()
  })

  it('updates the layout and navigation orientation without losing the selected tab', async () => {
    const wrapper = mount(Tabs, {
      props: { modelValue: 'tab1' },
      slots: { default: () => h(Tab, { name: 'tab1', label: 'Tab 1' }, () => 'Content') },
    })

    for (const tabPosition of ['left', 'right', 'bottom', 'top'] as const) {
      await wrapper.setProps({ tabPosition })
      expect(wrapper.attributes('data-position')).toBe(tabPosition)
      const vertical = tabPosition === 'left' || tabPosition === 'right'
      expect(wrapper.get('[role="tablist"]').attributes('aria-orientation')).toBe(vertical ? 'vertical' : 'horizontal')
      expect(wrapper.get('[aria-selected="true"]').text()).toBe('Tab 1')
      expect(wrapper.get('[role="tabpanel"]').text()).toBe('Content')
    }
    wrapper.unmount()
  })

  it('applies the legacy cssClass and customWidth props to the root', () => {
    const wrapper = mount(Tabs, {
      props: {
        cssClass: 'account-tabs',
        customWidth: '24rem',
      },
    })

    expect(wrapper.classes()).toContain('account-tabs')
    expect(wrapper.attributes('style')).toContain('width: 24rem')
  })

  it('renders tab content correctly when active', () => {
    const wrapper = mount(Tabs, {
      props: {
        modelValue: 'tab1',
      },
      slots: {
        default: `
          <CTab name="tab1" label="Tab 1">
            <div class="active-content">Active Content</div>
          </CTab>
        `,
      },
      global: {
        components: {
          CTab: Tab,
        },
      },
    })

    // 验证激活的tab内容是否显示
    expect(wrapper.find('.active-content').exists()).toBeTruthy()
  })

  it('does not render inactive tab content', () => {
    const wrapper = mount(Tabs, {
      props: {
        modelValue: 'tab1',
      },
      slots: {
        default: `
          <CTab name="tab1" label="Tab 1">
            <div class="active-content">Active Content</div>
          </CTab>
          <CTab name="tab2" label="Tab 2">
            <div class="inactive-content">Inactive Content</div>
          </CTab>
        `,
      },
      global: {
        components: {
          CTab: Tab,
        },
      },
    })

    // 验证未激活的tab内容是否隐藏
    expect(wrapper.find('.inactive-content').exists()).toBeFalsy()
  })

  it('emits change and update:modelValue when clicking another tab', async () => {
    const wrapper = mount(Tabs, {
      props: {
        modelValue: 'tab1',
      },
      slots: {
        default: () => [
          h(Tab, { name: 'tab1', label: 'Tab 1' }, () => h('div', 'Content 1')),
          h(Tab, { name: 'tab2', label: 'Tab 2' }, () => h('div', 'Content 2')),
        ],
      },
    })

    await nextTick()
    const navItems = wrapper.findAll('p')
    await navItems[1].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['tab2'])
    expect(wrapper.emitted('change')?.[0]).toEqual(['tab2'])
  })

  it('does not emit when clicking active tab', async () => {
    const wrapper = mount(Tabs, {
      props: {
        modelValue: 'tab1',
      },
      slots: {
        default: () => h(Tab, { name: 'tab1', label: 'Tab 1' }, () => h('div', 'Content 1')),
      },
    })

    await nextTick()
    await wrapper.find('p').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect(wrapper.emitted('change')).toBeUndefined()
  })

  it('updates the active tab when modelValue changes externally', async () => {
    const wrapper = mount(Tabs, {
      props: { modelValue: 'tab1' },
      slots: {
        default: () => [
          h(Tab, { name: 'tab1', label: 'Tab 1' }, () => h('div', { class: 'content-1' }, 'One')),
          h(Tab, { name: 'tab2', label: 'Tab 2' }, () => h('div', { class: 'content-2' }, 'Two')),
        ],
      },
    })

    await wrapper.setProps({ modelValue: 'tab2' })
    expect(wrapper.find('.content-1').exists()).toBe(false)
    expect(wrapper.find('.content-2').exists()).toBe(true)
  })

  it('does not activate disabled tabs and skips them during keyboard navigation', async () => {
    const wrapper = mount(Tabs, {
      props: { modelValue: 'tab1' },
      slots: {
        default: () => [
          h(Tab, { name: 'tab1', label: 'Tab 1' }),
          h(Tab, { name: 'tab2', label: 'Tab 2', disabled: true }),
          h(Tab, { name: 'tab3', label: 'Tab 3' }),
        ],
      },
    })
    await nextTick()
    const tabs = wrapper.findAll('[role="tab"]')

    await tabs[1].trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    await tabs[0].trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['tab3'])
  })

  it('exposes tablist tab and tabpanel aria roles linking each other', async () => {
    const wrapper = mount(Tabs, {
      props: { modelValue: 'tab1' },
      slots: {
        default: () => [
          h(Tab, { name: 'tab1', label: 'Tab 1' }, () => h('div', 'Content 1')),
          h(Tab, { name: 'tab2', label: 'Tab 2' }, () => h('div', 'Content 2')),
        ],
      },
    })
    await nextTick()
    const tablist = wrapper.find('[role="tablist"]')
    expect(tablist.exists()).toBe(true)
    expect(tablist.attributes('aria-orientation')).toBe('horizontal')
    const tabs = wrapper.findAll('[role="tab"]')
    expect(tabs.length).toBe(2)
    expect(tabs[0].attributes('aria-selected')).toBe('true')
    expect(tabs[0].attributes('aria-controls')).toBe('c-tabpanel-tab1')
    expect(tabs[1].attributes('aria-selected')).toBe('false')
    const panel = wrapper.find('[role="tabpanel"]')
    expect(panel.attributes('id')).toBe('c-tabpanel-tab1')
    expect(panel.attributes('aria-labelledby')).toBe('c-tab-tab1')
  })

  it('renders card and left nav classes plus title slot', async () => {
    const wrapper = mount(Tabs, {
      props: {
        modelValue: 'tab1',
        type: 'card',
        tabPosition: 'left',
      },
      slots: {
        default: () =>
          h(
            Tab,
            { name: 'tab1' },
            {
              title: () => h('span', { class: 'title-slot' }, 'Custom'),
              default: () => h('div', 'Content'),
            },
          ),
      },
    })

    await nextTick()
    expect(wrapper.find('.ccui-tabs-nav-card--left').exists()).toBe(true)
    expect(wrapper.find('.title-slot').text()).toBe('Custom')
  })
})

it('无样式标签仍可由键盘进入，导航和面板可单独定制', async () => {
  const wrapper = mount(Tabs, {
    props: { unstyled: true, ui: { root: 'custom-tabs', nav: 'custom-nav', tab: 'custom-tab' } },
    slots: {
      default: () => [h(Tab, { name: 'a', disabled: true }), h(Tab, { name: 'b', ui: { root: 'custom-panel' } })],
    },
  })
  await nextTick()
  expect(wrapper.classes()).toContain('custom-tabs')
  expect(wrapper.get('.custom-nav .custom-tab[tabindex="0"]').attributes('aria-disabled')).toBeUndefined()
  await wrapper.get('.custom-tab[tabindex="0"]').trigger('keydown', { key: 'Enter' })
  expect(wrapper.emitted('change')?.[0]).toEqual(['b'])
  await wrapper.setProps({ modelValue: 'b' })
  expect(wrapper.get('.custom-panel').attributes('data-unstyled')).toBeDefined()
  wrapper.unmount()
})
