import { mount, shallowMount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vite-plus/test'
import { nextTick } from 'vue'
import { CcTooltip } from '../index'

// 测试辅助函数
function createWrapper(props = {}, slots = {}) {
  return mount(CcTooltip, {
    props: {
      teleported: false,
      ...props,
    },
    slots: {
      default: '<button>Trigger</button>',
      ...slots,
    },
  })
}

function createShallowWrapper(props = {}, slots = {}) {
  return shallowMount(CcTooltip, {
    props: {
      teleported: false,
      ...props,
    },
    slots: {
      default: '<button>Trigger</button>',
      ...slots,
    },
  })
}

describe('tooltip', () => {
  let wrapper: any

  beforeEach(() => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1024,
    })
    Object.defineProperty(window, 'innerHeight', {
      writable: true,
      configurable: true,
      value: 768,
    })
  })

  afterEach(() => {
    if (wrapper) {
      wrapper.unmount()
    }
    vi.clearAllTimers()
  })

  it('cancels a pending hover when disabled before the delay expires', async () => {
    vi.useFakeTimers()
    try {
      wrapper = createWrapper({ showAfter: 100, trigger: 'hover' })
      await wrapper.find('.ccui-tooltip__trigger').trigger('mouseenter')
      await wrapper.setProps({ disabled: true })
      await vi.advanceTimersByTimeAsync(100)
      expect(wrapper.emitted('show')).toBeUndefined()
      expect(wrapper.find('.ccui-tooltip__popper').exists()).toBe(false)
    } finally {
      vi.useRealTimers()
    }
  })

  describe('基础功能', () => {
    it('正确渲染组件', () => {
      wrapper = createShallowWrapper()
      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.ccui-tooltip').exists()).toBe(true)
      expect(wrapper.find('.ccui-tooltip__trigger').exists()).toBe(true)
    })

    it('显示内容', async () => {
      wrapper = createWrapper({
        content: 'Test tooltip content',
        visible: true,
      })
      await nextTick()
      expect(wrapper.find('.ccui-tooltip__popper').exists()).toBe(true)
      expect(wrapper.find('.ccui-tooltip__content').text()).toBe('Test tooltip content')
    })

    it('支持插槽内容', async () => {
      wrapper = createWrapper({ visible: true }, { content: '<div class="custom-content">Custom content</div>' })
      await nextTick()
      expect(wrapper.find('.custom-content').exists()).toBe(true)
      expect(wrapper.find('.custom-content').text()).toBe('Custom content')
    })

    it('支持 HTML 内容', async () => {
      wrapper = createWrapper({
        content: '<strong>Bold text</strong>',
        rawContent: true,
        visible: true,
      })
      await nextTick()
      expect(wrapper.find('.ccui-tooltip__content strong').exists()).toBe(true)
    })
  })

  describe('主题与样式', () => {
    it.each([
      ['dark', 'ccui-tooltip__popper--dark'],
      ['light', 'ccui-tooltip__popper--light'],
    ])('应用 %s 主题', async (effect, expectedClass) => {
      wrapper = createWrapper({
        content: 'Test',
        effect: effect as any,
        visible: true,
      })
      await nextTick()
      expect(wrapper.find(`.${expectedClass}`).exists()).toBe(true)
    })

    it('应用位置样式', async () => {
      const placements = ['top', 'bottom', 'left', 'right']
      wrapper = createWrapper({
        content: 'Test',
        placement: 'top',
        visible: true,
      })

      for (const placement of placements) {
        await wrapper.setProps({ placement: placement as any })
        await nextTick()
        expect(wrapper.find(`.ccui-tooltip__popper--${placement}`).exists()).toBe(true)
      }
    })

    it.each([
      [true, true],
      [false, false],
    ])('箭头显示状态: showArrow=%s', async (showArrow, shouldExist) => {
      wrapper = createWrapper({
        content: 'Test',
        showArrow,
        visible: true,
      })
      await nextTick()
      expect(wrapper.find('.ccui-tooltip__arrow').exists()).toBe(shouldExist)
    })
  })

  describe('交互功能', () => {
    it('悬停时显示与隐藏', async () => {
      wrapper = createWrapper({ content: 'Test', trigger: 'hover', hideAfter: 0 })
      const trigger = wrapper.find('.ccui-tooltip__trigger')
      await trigger.trigger('mouseenter')
      await nextTick()
      expect(wrapper.find('.ccui-tooltip__popper').exists()).toBe(true)
      await trigger.trigger('mouseleave')
      await nextTick()
      expect(wrapper.find('.ccui-tooltip__popper').exists()).toBe(false)
    })

    it('点击时切换显示状态', async () => {
      wrapper = createWrapper({ content: 'Test', trigger: 'click' })
      const trigger = wrapper.find('.ccui-tooltip__trigger')
      await trigger.trigger('click')
      await nextTick()
      expect(wrapper.find('.ccui-tooltip__popper').exists()).toBe(true)
      await trigger.trigger('click')
      await nextTick()
      expect(wrapper.find('.ccui-tooltip__popper').exists()).toBe(false)
    })

    it('获得焦点时显示，失焦时隐藏', async () => {
      wrapper = createWrapper({ content: 'Test', trigger: 'focus', hideAfter: 0 }, { default: '<input type="text" />' })
      const trigger = wrapper.find('.ccui-tooltip__trigger')
      await trigger.trigger('focus')
      await nextTick()
      expect(wrapper.find('.ccui-tooltip__popper').exists()).toBe(true)
      await trigger.trigger('blur')
      await nextTick()
      expect(wrapper.find('.ccui-tooltip__popper').exists()).toBe(false)
    })

    it('Escape hides an open tooltip and emits the visibility update', async () => {
      wrapper = createWrapper({ content: 'Test', trigger: 'click' })
      const trigger = wrapper.find('.ccui-tooltip__trigger')
      await trigger.trigger('click')
      expect(wrapper.find('.ccui-tooltip__popper').exists()).toBe(true)

      await trigger.trigger('keydown', { key: 'Escape' })
      expect(wrapper.find('.ccui-tooltip__popper').exists()).toBe(false)
      expect(wrapper.emitted('update:visible')?.at(-1)).toEqual([false])
    })
  })

  describe('禁用状态', () => {
    it('禁用时不显示', async () => {
      wrapper = createWrapper({ content: 'Test', disabled: true, trigger: 'hover' })
      const trigger = wrapper.find('.ccui-tooltip__trigger')
      await trigger.trigger('mouseenter')
      await nextTick()
      expect(wrapper.find('.ccui-tooltip__popper').exists()).toBe(false)
      expect(trigger.attributes('aria-disabled')).toBe('true')
      expect(trigger.attributes('tabindex')).toBe('-1')
    })
  })

  describe('延迟功能', () => {
    beforeEach(() => {
      vi.useFakeTimers()
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('延迟显示', async () => {
      wrapper = createWrapper({ content: 'Test', trigger: 'hover', showAfter: 100 })
      const trigger = wrapper.find('.ccui-tooltip__trigger')
      await trigger.trigger('mouseenter')
      await nextTick()
      expect(wrapper.find('.ccui-tooltip__popper').exists()).toBe(false)
      vi.advanceTimersByTime(100)
      await nextTick()
      expect(wrapper.find('.ccui-tooltip__popper').exists()).toBe(true)
    })

    it('延迟隐藏', async () => {
      wrapper = createWrapper({ content: 'Test', trigger: 'hover', hideAfter: 100 })
      const trigger = wrapper.find('.ccui-tooltip__trigger')
      await trigger.trigger('mouseenter')
      await nextTick()
      expect(wrapper.find('.ccui-tooltip__popper').exists()).toBe(true)
      await trigger.trigger('mouseleave')
      await nextTick()
      expect(wrapper.find('.ccui-tooltip__popper').exists()).toBe(true)
      vi.advanceTimersByTime(100)
      await nextTick()
      expect(wrapper.find('.ccui-tooltip__popper').exists()).toBe(false)
    })
  })

  describe('事件触发', () => {
    it('触发事件', async () => {
      const beforeShow = vi.fn()
      const show = vi.fn()
      const beforeHide = vi.fn()
      const hide = vi.fn()
      wrapper = createWrapper({
        content: 'Test',
        trigger: 'hover',
        hideAfter: 0,
        'onBefore-show': beforeShow,
        onShow: show,
        'onBefore-hide': beforeHide,
        onHide: hide,
      })
      const trigger = wrapper.find('.ccui-tooltip__trigger')
      await trigger.trigger('mouseenter')
      await nextTick()
      expect(beforeShow).toHaveBeenCalled()
      expect(show).toHaveBeenCalled()
      await trigger.trigger('mouseleave')
      await nextTick()
      expect(beforeHide).toHaveBeenCalled()
      expect(hide).toHaveBeenCalled()
    })
  })

  describe('可访问性', () => {
    it('aRIA 属性', async () => {
      wrapper = createWrapper({ content: 'Test', ariaLabel: 'Test tooltip', visible: true })
      await nextTick()
      const trigger = wrapper.find('.ccui-tooltip__trigger')
      const popper = wrapper.find('.ccui-tooltip__popper')
      expect(trigger.attributes('aria-label')).toBe('Test tooltip')
      // aria-describedby 匹配实际的 popper id（格式 ccui-tooltip__popper-{n}）
      const popperId = popper.attributes('id')
      expect(popperId).toMatch(/^ccui-tooltip__popper-\d+$/)
      expect(trigger.attributes('aria-describedby')).toBe(popperId)
      expect(popper.attributes('role')).toBe('tooltip')
    })

    it('多个 tooltip 实例 popper id 唯一', async () => {
      const w1 = createWrapper({ content: 'A', visible: true })
      const w2 = createWrapper({ content: 'B', visible: true })
      await nextTick()
      const id1 = w1.find('.ccui-tooltip__popper').attributes('id')
      const id2 = w2.find('.ccui-tooltip__popper').attributes('id')
      expect(id1).toBeTruthy()
      expect(id2).toBeTruthy()
      expect(id1).not.toBe(id2)
      w1.unmount()
      w2.unmount()
    })
  })

  describe('visible & 样式', () => {
    it('visible=true 显示浮层', async () => {
      const wrapper = mount(CcTooltip, {
        props: { teleported: false, visible: true, content: 'X' },
        slots: { default: '<button>T</button>' },
      })
      await nextTick()
      expect(wrapper.find('.ccui-tooltip__popper').exists()).toBe(true)
    })

    it('visible=false 隐藏浮层', async () => {
      const wrapper = mount(CcTooltip, {
        props: { teleported: false, visible: false, content: 'X' },
        slots: { default: '<button>T</button>' },
      })
      await nextTick()
      expect(wrapper.find('.ccui-tooltip__popper').exists()).toBe(false)
    })

    it('color 应用到 popper 背景 inline style', async () => {
      const wrapper = mount(CcTooltip, {
        props: { teleported: false, visible: true, content: 'X', color: '#ff7875' },
        slots: { default: '<button>T</button>' },
      })
      await nextTick()
      const popper = wrapper.find('.ccui-tooltip__popper')
      expect(popper.attributes('style')).toContain('background-color: rgb(255, 120, 117)')
    })

    it('popperClass 注入 popper 根类', async () => {
      const wrapper = mount(CcTooltip, {
        props: { teleported: false, visible: true, content: 'X', popperClass: 'custom-popper' },
        slots: { default: '<button>T</button>' },
      })
      await nextTick()
      expect(wrapper.find('.ccui-tooltip__popper').classes()).toContain('custom-popper')
    })

    it('update:visible 同步触发', async () => {
      const wrapper = mount(CcTooltip, {
        props: { teleported: false, content: 'X', trigger: 'click' },
        slots: { default: '<button>T</button>' },
      })
      await wrapper.find('.ccui-tooltip__trigger').trigger('click')
      await nextTick()
      expect(wrapper.emitted('update:visible')).toBeTruthy()
      expect(wrapper.emitted('update:visible')![0]).toEqual([true])
    })
  })
})
