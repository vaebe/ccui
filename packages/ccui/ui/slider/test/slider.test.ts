import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vite-plus/test'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { CcSlider } from '../index'

const ns = useNamespace('slider', true)

// Helper: mock getBoundingClientRect on wrapper element
function stubSliderRect(wrapper: any, width = 200, height = 32) {
  const el = wrapper.find(ns.e('wrapper')).element
  vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
    left: 0,
    top: 0,
    width,
    height,
    right: width,
    bottom: height,
    x: 0,
    y: 0,
    toJSON() {},
  } as DOMRect)
}

describe('slider', () => {
  // ─── 渲染 ─────────────────────────────────────────────

  it('renders track, bar, and button', () => {
    const wrapper = mount(CcSlider)
    expect(wrapper.find(ns.b()).exists()).toBe(true)
    expect(wrapper.find(ns.e('wrapper')).exists()).toBe(true)
    expect(wrapper.find(ns.e('track')).exists()).toBe(true)
    expect(wrapper.find(ns.e('button')).exists()).toBe(true)
    wrapper.unmount()
  })

  it('positions bar width from modelValue', () => {
    const wrapper = mount(CcSlider, { props: { modelValue: 40 } })
    const bar = wrapper.find(ns.e('bar'))
    expect((bar.element as HTMLElement).style.width).toBe('40%')
    wrapper.unmount()
  })

  it('renders two buttons in range mode', () => {
    const wrapper = mount(CcSlider, { props: { range: true, modelValue: [20, 80] } })
    expect(wrapper.findAll(ns.e('button-wrapper')).length).toBe(2)
    wrapper.unmount()
  })

  it('applies disabled modifier and prevents interaction', async () => {
    const wrapper = mount(CcSlider, { props: { disabled: true, modelValue: 50 } })
    expect(wrapper.find(ns.m('disabled')).exists()).toBe(true)

    stubSliderRect(wrapper)
    await wrapper.find(ns.e('wrapper')).trigger('click', { clientX: 100 })
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    wrapper.unmount()
  })

  it('applies vertical modifier', () => {
    const wrapper = mount(CcSlider, { props: { vertical: true } })
    expect(wrapper.find(ns.m('vertical')).exists()).toBe(true)
    wrapper.unmount()
  })

  it('applies size modifier', () => {
    const wrapper = mount(CcSlider, { props: { size: 'large' } })
    expect(wrapper.find(ns.m('large')).exists()).toBe(true)
    wrapper.unmount()
  })

  // ─── ARIA ──────────────────────────────────────────────

  it('sets aria attributes on button', () => {
    const wrapper = mount(CcSlider, { props: { modelValue: 30, min: 0, max: 100 } })
    const btn = wrapper.find(ns.e('button'))
    expect(btn.attributes('role')).toBe('slider')
    expect(btn.attributes('aria-valuemin')).toBe('0')
    expect(btn.attributes('aria-valuemax')).toBe('100')
    expect(btn.attributes('aria-valuenow')).toBe('30')
    wrapper.unmount()
  })

  it('applies ariaLabel and label props', () => {
    const w1 = mount(CcSlider, { props: { ariaLabel: 'Volume' } })
    expect(w1.find(ns.e('button')).attributes('aria-label')).toBe('Volume')
    w1.unmount()

    const w2 = mount(CcSlider, { props: { label: 'Brightness' } })
    expect(w2.find(ns.e('button')).attributes('aria-label')).toBe('Brightness')
    w2.unmount()
  })

  it('exposes only the interactive thumb as a slider', () => {
    const wrapper = mount(CcSlider, { props: { modelValue: 30, ariaLabel: 'Volume' } })
    expect(wrapper.find(ns.e('wrapper')).attributes('role')).toBeUndefined()
    expect(wrapper.findAll('[role="slider"]')).toHaveLength(1)
    expect(wrapper.find('[role="slider"]').attributes('aria-label')).toBe('Volume')
    wrapper.unmount()
  })

  it('range mode shows custom aria labels for start and end', () => {
    const wrapper = mount(CcSlider, {
      props: { range: true, modelValue: [20, 80], rangeStartLabel: 'Start', rangeEndLabel: 'End' },
    })
    const buttons = wrapper.findAll(ns.e('button'))
    expect(buttons[0].attributes('aria-label')).toBe('Start')
    expect(buttons[1].attributes('aria-label')).toBe('End')
    wrapper.unmount()
  })

  it('formatValueText customizes aria-valuetext', () => {
    const wrapper = mount(CcSlider, {
      props: { modelValue: 50, formatValueText: (v: number) => `${v} degrees` },
    })
    expect(wrapper.find(ns.e('button')).attributes('aria-valuetext')).toBe('50 degrees')
    wrapper.unmount()
  })

  // ─── 点击交互 ─────────────────────────────────────────

  it('click on slider emits precise value aligned to step', async () => {
    const wrapper = mount(CcSlider, { props: { modelValue: 0, step: 10, min: 0, max: 100 } })
    stubSliderRect(wrapper, 200)

    // clientX=50 → 25% of 200px → 25 → rounded to step 10 → 30
    await wrapper.find(ns.e('wrapper')).trigger('click', { clientX: 50 })

    const emitted = wrapper.emitted('update:modelValue')!
    expect(emitted).toBeDefined()
    expect(emitted[0][0]).toBe(30)

    // also emits change, change-complete (拖动结束), and input
    expect(wrapper.emitted('change')).toBeDefined()
    expect(wrapper.emitted('change-complete')).toBeDefined()
    // change 与 change-complete 触发次数与 payload 完全一致（alias 关系）
    expect(wrapper.emitted('change-complete')!.length).toBe(wrapper.emitted('change')!.length)
    expect(wrapper.emitted('input')).toBeDefined()
    wrapper.unmount()
  })

  // ─── 键盘交互 ─────────────────────────────────────────

  it('ArrowRight increments by step', async () => {
    const wrapper = mount(CcSlider, { props: { modelValue: 50, step: 5 } })
    await wrapper.find(ns.e('button')).trigger('keydown', { key: 'ArrowRight' })

    expect(wrapper.emitted('update:modelValue')![0][0]).toBe(55)
    expect(wrapper.emitted('change')).toBeDefined()
    // change-complete 与 change 同步触发（拖动结束语义）
    expect(wrapper.emitted('change-complete')).toBeDefined()
    expect(wrapper.emitted('change-complete')!.length).toBe(wrapper.emitted('change')!.length)
    wrapper.unmount()
  })

  it('ArrowLeft decrements by step', async () => {
    const wrapper = mount(CcSlider, { props: { modelValue: 50, step: 5 } })
    await wrapper.find(ns.e('button')).trigger('keydown', { key: 'ArrowLeft' })

    expect(wrapper.emitted('update:modelValue')![0][0]).toBe(45)
    expect(wrapper.emitted('change')).toBeDefined()
    wrapper.unmount()
  })

  it('Home goes to min, End goes to max', async () => {
    const wrapper = mount(CcSlider, { props: { modelValue: 50, min: 10, max: 90 } })
    const btn = wrapper.find(ns.e('button'))

    await btn.trigger('keydown', { key: 'Home' })
    expect(wrapper.emitted('update:modelValue')![0][0]).toBe(10)

    await btn.trigger('keydown', { key: 'End' })
    expect(wrapper.emitted('update:modelValue')![1][0]).toBe(90)
    wrapper.unmount()
  })

  it('keyboard does not emit when disabled', async () => {
    const wrapper = mount(CcSlider, { props: { modelValue: 50, disabled: true } })
    await wrapper.find(ns.e('button')).trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    wrapper.unmount()
  })

  it('ArrowRight clamps at max boundary', async () => {
    const wrapper = mount(CcSlider, { props: { modelValue: 99, step: 5, max: 100 } })
    await wrapper.find(ns.e('button')).trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')![0][0]).toBe(100)
    wrapper.unmount()
  })

  // ─── 拖拽 ─────────────────────────────────────────────

  it('mousedown starts drag and registers document listeners', async () => {
    const addSpy = vi.spyOn(document, 'addEventListener')
    const wrapper = mount(CcSlider, { props: { modelValue: 50 } })

    stubSliderRect(wrapper)
    await wrapper.find(ns.e('button')).trigger('mousedown', { clientX: 50, preventDefault: () => {} })

    expect(addSpy).toHaveBeenCalledWith('mousemove', expect.any(Function))
    expect(addSpy).toHaveBeenCalledWith('mouseup', expect.any(Function))
    addSpy.mockRestore()
    wrapper.unmount()
  })

  it('touchcancel ends a drag and removes touch listeners', async () => {
    const removeSpy = vi.spyOn(document, 'removeEventListener')
    const wrapper = mount(CcSlider, { props: { modelValue: 50 } })

    stubSliderRect(wrapper)
    const touchStart = new Event('touchstart', { bubbles: true, cancelable: true })
    Object.defineProperty(touchStart, 'touches', { value: [{ clientX: 100, clientY: 0 }] })
    wrapper.find(ns.e('button')).element.dispatchEvent(touchStart)
    document.dispatchEvent(new Event('touchcancel'))

    expect(removeSpy).toHaveBeenCalledWith('touchcancel', expect.any(Function))
    expect(wrapper.emitted('change-complete')).toBeDefined()
    removeSpy.mockRestore()
    wrapper.unmount()
  })

  // ─── Tooltip ──────────────────────────────────────────

  it('shows tooltip on hover with value text', async () => {
    const wrapper = mount(CcSlider, { props: { showTooltip: true, modelValue: 50 } })
    await wrapper.find(ns.e('button')).trigger('mouseenter')

    const tooltip = wrapper.findComponent({ name: 'CcTooltip' })
    expect(tooltip.exists()).toBe(true)
    expect(tooltip.props('visible')).toBe(true)
    expect(tooltip.props('content')).toBe('50')
    wrapper.unmount()
  })

  it('hides tooltip when showTooltip is false', () => {
    const wrapper = mount(CcSlider, { props: { showTooltip: false } })
    expect(wrapper.findComponent({ name: 'CcTooltip' }).exists()).toBe(false)
    wrapper.unmount()
  })

  it('tipsRenderer customizes tooltip text', async () => {
    const wrapper = mount(CcSlider, {
      props: { modelValue: 5, tipsRenderer: (v: number) => `${v} apples`, showTooltip: true },
    })
    await wrapper.find(ns.e('button')).trigger('mouseenter')
    expect(wrapper.findComponent({ name: 'CcTooltip' }).props('content')).toBe('5 apples')
    wrapper.unmount()
  })

  it('tipsRenderer=null clears tooltip content', () => {
    const wrapper = mount(CcSlider, { props: { modelValue: 50, tipsRenderer: null } })
    const tooltip = wrapper.findComponent({ name: 'CcTooltip' })
    expect(tooltip.exists()).toBe(true)
    expect(tooltip.props('content')).toBe('')
    wrapper.unmount()
  })

  it('placement prop is forwarded to tooltip', async () => {
    const wrapper = mount(CcSlider, {
      props: { modelValue: 50, placement: 'bottom', showTooltip: true },
    })
    await wrapper.find(ns.e('button')).trigger('mouseenter')
    expect(wrapper.findComponent({ name: 'CcTooltip' }).props('placement')).toBe('bottom')
    wrapper.unmount()
  })

  // ─── Input 联动 ────────────────────────────────────────

  it('shows input number when showInput is true', () => {
    const wrapper = mount(CcSlider, { props: { showInput: true, modelValue: 50 } })
    expect(wrapper.find(ns.e('input')).exists()).toBe(true)
    expect(wrapper.findComponent({ name: 'CcInputNumber' }).exists()).toBe(true)
    wrapper.unmount()
  })

  it('hides input in range mode even if showInput is true', () => {
    const wrapper = mount(CcSlider, { props: { showInput: true, range: true, modelValue: [20, 80] } })
    expect(wrapper.find(ns.e('input')).exists()).toBe(false)
    wrapper.unmount()
  })

  it('input change emits clamped value', async () => {
    const wrapper = mount(CcSlider, { props: { showInput: true, modelValue: 50, min: 0, max: 100 } })
    const input = wrapper.findComponent({ name: 'CcInputNumber' })

    await input.vm.$emit('update:modelValue', 75)
    expect(wrapper.emitted('update:modelValue')![0][0]).toBe(75)
    expect(wrapper.emitted('change')).toBeDefined()
    wrapper.unmount()
  })

  it('input value exceeding max is clamped to max', async () => {
    const wrapper = mount(CcSlider, { props: { showInput: true, modelValue: 50, min: 0, max: 100 } })
    await wrapper.findComponent({ name: 'CcInputNumber' }).vm.$emit('update:modelValue', 150)
    expect(wrapper.emitted('update:modelValue')![0][0]).toBe(100)
    wrapper.unmount()
  })

  it('input value below min is clamped to min', async () => {
    const wrapper = mount(CcSlider, { props: { showInput: true, modelValue: 50, min: 0, max: 100 } })
    await wrapper.findComponent({ name: 'CcInputNumber' }).vm.$emit('update:modelValue', -10)
    expect(wrapper.emitted('update:modelValue')![0][0]).toBe(0)
    wrapper.unmount()
  })

  it('inputSize prop is forwarded to InputNumber', () => {
    const wrapper = mount(CcSlider, { props: { showInput: true, inputSize: 'large', modelValue: 50 } })
    expect(wrapper.findComponent({ name: 'CcInputNumber' }).props('size')).toBe('large')
    wrapper.unmount()
  })

  it('showInputControls=false hides controls', () => {
    const wrapper = mount(CcSlider, { props: { showInput: true, showInputControls: false, modelValue: 50 } })
    const input = wrapper.findComponent({ name: 'CcInputNumber' })
    expect(input.props('controls')).toBe(false)
    wrapper.unmount()
  })

  // ─── Marks & Stops ────────────────────────────────────

  it('renders marks at correct positions', () => {
    const marks = { 0: '0°C', 25: '25°C', 50: '50°C', 75: '75°C', 100: '100°C' }
    const wrapper = mount(CcSlider, { props: { marks } })

    const markEls = wrapper.findAll(ns.e('mark'))
    expect(markEls.length).toBe(5)

    const labels = wrapper.findAll(ns.e('mark-label'))
    expect(labels[0].text()).toBe('0°C')
    expect(labels[4].text()).toBe('100°C')
    wrapper.unmount()
  })

  it('renders stops based on step', () => {
    const wrapper = mount(CcSlider, { props: { showStops: true, step: 10 } })
    expect(wrapper.find(ns.e('stops')).exists()).toBe(true)
    expect(wrapper.findAll(ns.e('stop')).length).toBe(11)
    wrapper.unmount()
  })

  // ─── showDefaultTooltip / persistent ───────────────────

  it('showDefaultTooltip overrides tipsRenderer=null', async () => {
    const wrapper = mount(CcSlider, {
      props: { modelValue: 50, tipsRenderer: null, showTooltip: true, showDefaultTooltip: true },
    })
    await wrapper.find(ns.e('button')).trigger('mouseenter')
    const tooltip = wrapper.findComponent({ name: 'CcTooltip' })
    expect(tooltip.props('visible')).toBe(true)
    expect(tooltip.props('content')).toBe('50')
    wrapper.unmount()
  })

  describe('XL-4 ARIA', () => {
    it('button 加 role="slider" + aria-valuenow / valuemin / valuemax / orientation', () => {
      const wrapper = mount(CcSlider, { props: { modelValue: 30, min: 0, max: 100 } })
      const btn = wrapper.find(ns.e('button'))
      expect(btn.attributes('role')).toBe('slider')
      expect(btn.attributes('aria-valuenow')).toBe('30')
      expect(btn.attributes('aria-valuemin')).toBe('0')
      expect(btn.attributes('aria-valuemax')).toBe('100')
      expect(btn.attributes('aria-orientation')).toBe('horizontal')
      wrapper.unmount()
    })

    it('disabled 时 button 加 aria-disabled', () => {
      const wrapper = mount(CcSlider, { props: { modelValue: 30, disabled: true } })
      const btn = wrapper.find(ns.e('button'))
      expect(btn.attributes('aria-disabled')).toBe('true')
      wrapper.unmount()
    })

    it('vertical 时 aria-orientation=vertical', () => {
      const wrapper = mount(CcSlider, { props: { modelValue: 30, vertical: true } })
      const btn = wrapper.find(ns.e('button'))
      expect(btn.attributes('aria-orientation')).toBe('vertical')
      wrapper.unmount()
    })
  })
})

it('End reaches the maximum even when the last step is shorter', async () => {
  const wrapper = mount(CcSlider, { props: { modelValue: 6, step: 3, max: 10 } })
  await wrapper.get('[role="slider"]').trigger('keydown', { key: 'End' })
  expect(wrapper.emitted('change')).toEqual([[10]])
  wrapper.unmount()
})
