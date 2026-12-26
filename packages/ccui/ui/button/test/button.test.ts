import type { ButtonGroupProps, ButtonProps, ButtonSizeType, ButtonType } from '../index'
import { Search } from '@vaebe/ccui-icons'
import { mount, shallowMount } from '@vue/test-utils'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vite-plus/test'
import { effectScope, h, reactive } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { CcButton, CcButtonGroup } from '../index'

const ns = useNamespace('button', true)
const baseClass = ns.b()
function getTypeClass(type: ButtonType) {
  return ns.m(type)
}

function getSizeClass(type: ButtonSizeType) {
  return ns.m(type)
}

const roundClass = ns.m('round')
const circleClass = ns.m('circle')
const loadingClass = ns.m('loading')

afterEach(() => {
  // loading delay 用例即使断言提前失败，也不能把 fake timer 泄漏到后续测试。
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

// 测试辅助函数
function createWrapper(props = {}, slots = {}) {
  return mount(CcButton, {
    props,
    slots: {
      default: 'CcButton',
      ...slots,
    },
  })
}

function createShallowWrapper(props = {}, slots = {}) {
  return shallowMount(CcButton, {
    props,
    slots: {
      default: 'CcButton',
      ...slots,
    },
  })
}

describe('button', () => {
  it('从入口导出 CcButton 与 CcButtonGroup 公开类型', () => {
    expectTypeOf<ButtonProps['nativeType']>().toEqualTypeOf<'button' | 'submit' | 'reset'>()
    expectTypeOf<ButtonProps['loading']>().toMatchTypeOf<boolean | { delay?: number }>()
    expectTypeOf<ButtonGroupProps['size']>().toEqualTypeOf<ButtonSizeType>()
  })

  it('保留用户区域类名、图标插槽与含两个汉字的元素', async () => {
    expectTypeOf<keyof NonNullable<ButtonProps['ui']>>().toEqualTypeOf<'root' | 'icon' | 'content' | 'loadingIcon'>()
    const wrapper = mount(CcButton, {
      props: { ui: { root: 'action', icon: 'leading', content: 'caption', loadingIcon: 'pending' }, icon: 'fallback' },
      attrs: { class: 'personal' },
      slots: {
        default: () => h('strong', '搜索'),
        icon: () => h(Search, { strokeWidth: 2 }),
        loadingIcon: () => h('svg', { class: 'external' }),
      },
    })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['action', 'personal']))
    expect(wrapper.get('.leading').attributes('aria-hidden')).toBe('true')
    expect(wrapper.get('.leading svg').attributes('stroke-width')).toBe('2')
    expect(wrapper.get('.caption strong').text()).toBe('搜索')
    await wrapper.setProps({ loading: true })
    expect(wrapper.find('.pending svg.external').exists()).toBe(true)
    expect(wrapper.find('.leading').exists()).toBe(false)
  })

  it('dom', () => {
    const wrapper = createShallowWrapper({}, { default: '确定' })
    expect(wrapper.find(baseClass).exists()).toBeTruthy()
    // 注意：autoInsertSpace 默认 true，2 字 CJK 自动插空格
    expect(wrapper.find(baseClass).text()).toBe('确 定')
    wrapper.unmount()
  })

  it('type', async () => {
    const wrapper = createShallowWrapper({ type: 'primary' })
    expect(wrapper.find(getTypeClass('primary')).exists()).toBeTruthy()

    await wrapper.setProps({ type: 'success' })
    expect(wrapper.find(getTypeClass('success')).exists()).toBeTruthy()

    await wrapper.setProps({ type: 'warning' })
    expect(wrapper.find(getTypeClass('warning')).exists()).toBeTruthy()

    await wrapper.setProps({ type: 'danger' })
    expect(wrapper.find(getTypeClass('danger')).exists()).toBeTruthy()

    await wrapper.setProps({ type: 'info' })
    expect(wrapper.find(getTypeClass('info')).exists()).toBeTruthy()
  })

  it('size', async () => {
    const wrapper = createShallowWrapper({ size: 'small' })
    expect(wrapper.find(getSizeClass('small')).exists()).toBeTruthy()

    await wrapper.setProps({ size: 'large' })
    expect(wrapper.find(getSizeClass('large')).exists()).toBeTruthy()
  })

  it('round', async () => {
    const wrapper = createShallowWrapper({ round: true })
    expect(wrapper.find(roundClass).exists()).toBeTruthy()
  })

  it('circle', async () => {
    const wrapper = createShallowWrapper({ circle: true })
    expect(wrapper.find(circleClass).exists()).toBeTruthy()
  })

  it('click events', async () => {
    const handleClick = vi.fn()

    // Test normal click
    const wrapper = createWrapper({}, { default: 'Click me' })
    wrapper.element.addEventListener('click', handleClick)
    await wrapper.trigger('click')
    expect(handleClick).toBeCalled()
    wrapper.unmount()

    // Test disabled - no click
    handleClick.mockClear()
    const disabledWrapper = createWrapper({ disabled: true })
    const disabledClass = ns.m('disabled').substring(1)
    expect(disabledWrapper.find('button').classes()).toContain(disabledClass)
    disabledWrapper.element.addEventListener('click', handleClick)
    await disabledWrapper.trigger('click')
    expect(handleClick).not.toBeCalled()
    disabledWrapper.unmount()

    // Test loading - no click
    handleClick.mockClear()
    const loadingWrapper = createWrapper({ loading: true })
    expect(loadingWrapper.find(loadingClass).exists()).toBeTruthy()
    expect(loadingWrapper.find('button').attributes('disabled')).toBe('')
    expect(loadingWrapper.find('button').classes()).toContain(disabledClass)
    loadingWrapper.element.addEventListener('click', handleClick)
    await loadingWrapper.trigger('click')
    expect(handleClick).not.toBeCalled()
    loadingWrapper.unmount()
  })

  it('renders icon slot when provided', () => {
    const wrapper = createWrapper(
      {},
      {
        icon: '<i class="cc-icon-heart"></i>',
        default: 'Like',
      },
    )
    expect(wrapper.find('.cc-icon-heart').exists()).toBe(true)
    wrapper.unmount()
  })

  it('applies plain style when plain prop is true', async () => {
    const wrapper = createShallowWrapper({ type: 'primary', plain: true })
    expect(wrapper.find(ns.m('plain-primary')).exists()).toBeTruthy()
    wrapper.unmount()
  })

  it('sets nativeType attribute correctly', () => {
    const wrapper = createWrapper({ nativeType: 'submit' }, { default: 'Submit' })
    expect(wrapper.find('button').attributes('type')).toBe('submit')
    wrapper.unmount()
  })

  it('sets autofocus attribute when autofocus is true', () => {
    const wrapper = createWrapper({ autofocus: true }, { default: 'Focus' })
    expect(wrapper.find('button').attributes('autofocus')).toBe('')
    wrapper.unmount()
  })

  it('renders icon when icon prop is provided', () => {
    const wrapper = createWrapper({ icon: 'cc-icon-star' }, { default: 'Star' })
    expect(wrapper.find('.cc-icon-star').exists()).toBe(true)
    wrapper.unmount()
  })

  it('renders loading icon when loading is true', () => {
    const wrapper = createWrapper({ loading: true }, { default: 'Loading' })
    expect(wrapper.find(ns.e('loading-icon')).exists()).toBe(true)
    expect(wrapper.find(ns.e('loading-icon')).text()).toBe('')
    wrapper.unmount()
  })

  it('emits component click event when enabled', async () => {
    const wrapper = createWrapper()
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')?.length).toBe(1)
  })

  it('does not emit component click event when disabled or loading', async () => {
    const disabled = createWrapper({ disabled: true })
    await disabled.trigger('click')
    expect(disabled.emitted('click')).toBeUndefined()

    const loading = createWrapper({ loading: true })
    await loading.trigger('click')
    expect(loading.emitted('click')).toBeUndefined()
  })

  it('renders button without default content', () => {
    const wrapper = mount(CcButton)
    expect(wrapper.find(ns.e('content')).exists()).toBe(false)
  })

  describe('nativeType', () => {
    it('nativeType="submit" 透传到 <button type>', () => {
      const wrapper = createShallowWrapper({ nativeType: 'submit' })
      expect(wrapper.find('button').attributes('type')).toBe('submit')
    })

    it('nativeType="reset" 透传到 <button type>', () => {
      const wrapper = createShallowWrapper({ nativeType: 'reset' })
      expect(wrapper.find('button').attributes('type')).toBe('reset')
    })

    it('默认 nativeType="button"', () => {
      const wrapper = createShallowWrapper()
      expect(wrapper.find('button').attributes('type')).toBe('button')
    })
  })

  describe('danger / ghost / block', () => {
    it('danger=true 加 --dangerous 类', () => {
      const wrapper = createShallowWrapper({ danger: true })
      expect(wrapper.find(ns.m('dangerous')).exists()).toBe(true)
    })

    it('danger=true 与 type="danger" 互不冲突（两类同时存在）', () => {
      const wrapper = createShallowWrapper({ type: 'danger', danger: true })
      expect(wrapper.find(ns.m('danger')).exists()).toBe(true) // 旧 type 行为保留
      expect(wrapper.find(ns.m('dangerous')).exists()).toBe(true) // 新 boolean 也生效
    })

    it('ghost=true 加 --ghost 类', () => {
      const wrapper = createShallowWrapper({ ghost: true })
      expect(wrapper.find(ns.m('ghost')).exists()).toBe(true)
    })

    it('block=true 加 --block 类', () => {
      const wrapper = createShallowWrapper({ block: true })
      expect(wrapper.find(ns.m('block')).exists()).toBe(true)
    })
  })

  describe('href 渲染为 <a>', () => {
    it('设置 href 渲染 <a> 而非 <button>', () => {
      const wrapper = createShallowWrapper({ href: 'https://example.com' })
      expect(wrapper.find('a').exists()).toBe(true)
      expect(wrapper.find('a').attributes('href')).toBe('https://example.com')
      expect(wrapper.find('a').attributes('role')).toBeUndefined()
      expect(wrapper.find('a').attributes('tabindex')).toBeUndefined()
    })

    it('disabled <a> 不渲染 href 且 aria-disabled=true', () => {
      const wrapper = createShallowWrapper({ href: 'https://example.com', disabled: true })
      const link = wrapper.find('a')
      expect(link.attributes('href')).toBeUndefined()
      expect(link.attributes('aria-disabled')).toBe('true')
      expect(link.attributes('tabindex')).toBe('-1')
    })

    it('disabled <a> 阻止默认导航与父级委托点击', () => {
      const host = document.createElement('div')
      document.body.append(host)
      const delegatedClick = vi.fn()
      host.addEventListener('click', delegatedClick)
      const wrapper = mount(CcButton, {
        attachTo: host,
        props: { href: '/danger', disabled: true },
        slots: { default: () => 'Disabled link' },
      })
      const event = new MouseEvent('click', { bubbles: true, cancelable: true })

      wrapper.element.dispatchEvent(event)

      expect(event.defaultPrevented).toBe(true)
      expect(delegatedClick).not.toHaveBeenCalled()
      expect(wrapper.emitted('click')).toBeUndefined()
      expect(getComputedStyle(wrapper.element).pointerEvents).not.toBe('none')
      wrapper.unmount()
      host.remove()
    })

    it('原生 aria-label 透传，为纯图标 button 与 link 提供可访问名称', () => {
      const button = shallowMount(CcButton, { props: { icon: 'mdi:magnify' }, attrs: { 'aria-label': '搜索' } })
      const link = shallowMount(CcButton, {
        props: { href: '/search', icon: 'mdi:magnify' },
        attrs: { 'aria-label': '搜索页面' },
      })

      expect(button.find('button').attributes('aria-label')).toBe('搜索')
      expect(link.find('a').attributes('aria-label')).toBe('搜索页面')
    })

    it('target 透传到 <a>', () => {
      const wrapper = createShallowWrapper({ href: 'https://example.com', target: '_blank' })
      expect(wrapper.find('a').attributes('target')).toBe('_blank')
    })

    it('href 模式仅在可用时透传 autofocus', async () => {
      const wrapper = createShallowWrapper({ href: '/edit', autofocus: true })
      expect(wrapper.find('a').attributes('autofocus')).toBeDefined()

      await wrapper.setProps({ disabled: true })
      expect(wrapper.find('a').attributes('autofocus')).toBeUndefined()
    })
  })

  describe('iconPosition', () => {
    it('iconPosition="end" 加 --icon-end 类', () => {
      const wrapper = createShallowWrapper({ iconPosition: 'end', icon: 'mdi:home' })
      expect(wrapper.find(ns.m('icon-end')).exists()).toBe(true)
    })

    it('默认 iconPosition 不加 --icon-end 类', () => {
      const wrapper = createShallowWrapper({ icon: 'mdi:home' })
      expect(wrapper.find(ns.m('icon-end')).exists()).toBe(false)
    })
  })

  describe('autoInsertSpace', () => {
    it('两个 CJK 字符之间自动插空格', () => {
      const wrapper = createWrapper({}, { default: '按钮' })
      expect(wrapper.find(ns.e('content')).text()).toBe('按 钮')
    })

    it('autoInsertSpace=false 时保留原文', () => {
      const wrapper = createWrapper({ autoInsertSpace: false }, { default: '按钮' })
      expect(wrapper.find(ns.e('content')).text()).toBe('按钮')
    })

    it('非 2 字 CJK 不处理', () => {
      const w3 = createWrapper({}, { default: '三个字' })
      expect(w3.find(ns.e('content')).text()).toBe('三个字')

      const w1 = createWrapper({}, { default: '点' })
      expect(w1.find(ns.e('content')).text()).toBe('点')

      const wEn = createWrapper({}, { default: 'OK' })
      expect(wEn.find(ns.e('content')).text()).toBe('OK')
    })
  })

  describe('loading 对象形（delay / icon）', () => {
    it('loading={ delay: 50 } 延迟后才进入 loading', async () => {
      vi.useFakeTimers()
      const wrapper = createWrapper({ loading: { delay: 50 } }, { default: 'Save' })
      // delay 只延迟 spinner；逻辑 pending 必须立即阻止重复提交。
      expect(wrapper.find(loadingClass).exists()).toBe(false)
      expect(wrapper.find('button').attributes('disabled')).toBe('')
      expect(wrapper.find('button').attributes('aria-busy')).toBe('true')
      await wrapper.trigger('click')
      expect(wrapper.emitted('click')).toBeUndefined()
      // 推进 50ms 后进入 loading
      vi.advanceTimersByTime(60)
      await wrapper.vm.$nextTick()
      expect(wrapper.find(loadingClass).exists()).toBe(true)
      wrapper.unmount()
    })

    it('loading={} 无 delay 立即进入 loading', () => {
      const wrapper = createWrapper({ loading: {} }, { default: 'Save' })
      expect(wrapper.find(loadingClass).exists()).toBe(true)
      wrapper.unmount()
    })

    it('延迟 loading 的 href 在 spinner 前后都由根节点拦截事件', async () => {
      vi.useFakeTimers()
      const host = document.createElement('div')
      document.body.append(host)
      const delegatedClick = vi.fn()
      host.addEventListener('click', delegatedClick)
      const wrapper = mount(CcButton, {
        attachTo: host,
        props: { href: '/save', loading: { delay: 100 } },
        slots: { default: () => 'Save' },
      })
      const link = wrapper.find('a')

      expect(link.attributes('href')).toBeUndefined()
      expect(link.attributes('aria-disabled')).toBe('true')
      expect(link.attributes('aria-busy')).toBe('true')
      expect(link.attributes('tabindex')).toBe('-1')
      expect(wrapper.find(loadingClass).exists()).toBe(false)
      expect(getComputedStyle(link.element).pointerEvents).not.toBe('none')
      link.element.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
      expect(delegatedClick).not.toHaveBeenCalled()

      vi.advanceTimersByTime(100)
      await wrapper.vm.$nextTick()
      expect(wrapper.find(loadingClass).exists()).toBe(true)
      expect(getComputedStyle(link.element).pointerEvents).not.toBe('none')
      link.element.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }))
      expect(delegatedClick).not.toHaveBeenCalled()
      expect(wrapper.emitted('click')).toBeUndefined()

      wrapper.unmount()
      expect(vi.getTimerCount()).toBe(0)
      host.remove()
    })

    it('loading 切换：true → false 取消 delay 定时器', async () => {
      vi.useFakeTimers()
      const wrapper = createWrapper({ loading: { delay: 100 } }, { default: 'Save' })
      // 在 delay 期间撤回 loading
      await wrapper.setProps({ loading: false })
      expect(vi.getTimerCount()).toBe(0)
      expect(wrapper.find('button').attributes('disabled')).toBeUndefined()
      expect(wrapper.find('button').attributes('aria-busy')).toBeUndefined()
      vi.advanceTimersByTime(200)
      await wrapper.vm.$nextTick()
      expect(wrapper.find(loadingClass).exists()).toBe(false)
      wrapper.unmount()
    })

    it('同一响应式 loading 对象动态修改 delay 时重启单一显示计时器', async () => {
      vi.useFakeTimers()
      const loading = reactive({ delay: 0 })
      const wrapper = createWrapper({ loading }, { default: 'Save' })
      expect(wrapper.find(loadingClass).exists()).toBe(true)

      loading.delay = 100
      await wrapper.vm.$nextTick()
      expect(wrapper.find(loadingClass).exists()).toBe(false)
      expect(vi.getTimerCount()).toBe(1)

      vi.advanceTimersByTime(100)
      await wrapper.vm.$nextTick()
      expect(wrapper.find(loadingClass).exists()).toBe(true)
      expect(vi.getTimerCount()).toBe(0)
      wrapper.unmount()
    })

    it('SSR setup 对 delay loading 不创建计时器', () => {
      const setTimeoutSpy = vi.spyOn(globalThis, 'setTimeout')
      vi.spyOn(console, 'warn').mockImplementation(() => {})
      vi.stubGlobal('window', undefined)
      const scope = effectScope()
      const setup = (CcButton as unknown as { setup: (props: ButtonProps, context: unknown) => unknown }).setup

      scope.run(() => setup({ loading: { delay: 100 } } as ButtonProps, { slots: {}, emit: vi.fn() }))

      expect(setTimeoutSpy).not.toHaveBeenCalled()
      scope.stop()
    })
  })

  describe('CcButton.Group 注入', () => {
    it('Group 的 size 注入子按钮', async () => {
      const { CcButtonGroup } = await import('../index')
      const wrapper = mount({
        components: { CcButton, CcButtonGroup },
        template: `<CcButtonGroup size="large"><CcButton>A</CcButton><CcButton>B</CcButton></CcButtonGroup>`,
      })
      const btns = wrapper.findAll(baseClass)
      expect(btns.length).toBe(2)
      btns.forEach((btn) => {
        expect(btn.classes()).toContain('ccui-button--large')
      })
    })

    it('Group 的 disabled 注入子按钮', async () => {
      const { CcButtonGroup } = await import('../index')
      const wrapper = mount({
        components: { CcButton, CcButtonGroup },
        template: `<CcButtonGroup disabled><CcButton>A</CcButton></CcButtonGroup>`,
      })
      const btn = wrapper.find('button')
      expect(btn.attributes('disabled')).toBe('')
    })

    it('子按钮显式 size 优先于 Group', async () => {
      const { CcButtonGroup } = await import('../index')
      const wrapper = mount({
        components: { CcButton, CcButtonGroup },
        template: `<CcButtonGroup size="large"><CcButton size="small">A</CcButton></CcButtonGroup>`,
      })
      const btn = wrapper.find(baseClass)
      expect(btn.classes()).toContain('ccui-button--small')
      expect(btn.classes()).not.toContain('ccui-button--large')
    })

    it('Group 的 size/disabled 动态更新并透传原生 group 名称', async () => {
      const wrapper = mount(CcButtonGroup, {
        props: { size: 'small', disabled: false },
        attrs: { 'aria-label': '编辑操作' },
        slots: { default: () => h(CcButton, null, { default: () => 'Edit' }) },
      })
      expect(wrapper.attributes('role')).toBe('group')
      expect(wrapper.attributes('aria-label')).toBe('编辑操作')
      expect(wrapper.find('button').classes()).toContain('ccui-button--small')

      await wrapper.setProps({ size: 'large', disabled: true })

      expect(wrapper.find('button').classes()).toContain('ccui-button--large')
      expect(wrapper.find('button').classes()).not.toContain('ccui-button--small')
      expect(wrapper.find('button').attributes('disabled')).toBe('')
    })
  })

  describe('新 type 取值', () => {
    it('type="default" 仍渲染基类（无额外 modifier 误伤）', () => {
      const wrapper = createShallowWrapper({ type: 'default' })
      expect(wrapper.find(baseClass).exists()).toBe(true)
      expect(wrapper.find(ns.m('default')).exists()).toBe(true)
    })

    it('type="dashed" 渲染 --dashed', () => {
      const wrapper = createShallowWrapper({ type: 'dashed' })
      expect(wrapper.find(ns.m('dashed')).exists()).toBe(true)
    })

    it('type="link" 渲染 --link', () => {
      const wrapper = createShallowWrapper({ type: 'link' })
      expect(wrapper.find(ns.m('link')).exists()).toBe(true)
    })
  })

  describe('自定义 color（任意 CSS 字符串）', () => {
    it('实心型 type 注入 background-color + border-color', () => {
      const wrapper = createShallowWrapper({ type: 'primary', color: '#ff7875' })
      const style = wrapper.find('button').attributes('style') || ''
      expect(style).toContain('background-color: rgb(255, 120, 117)')
      expect(style).toContain('border-color: rgb(255, 120, 117)')
    })

    it('描边型 type（默认）注入 color + border-color', () => {
      const wrapper = createShallowWrapper({ color: '#1677ff' })
      const style = wrapper.find('button').attributes('style') || ''
      expect(style).toContain('color: rgb(22, 119, 255)')
      expect(style).toContain('border-color: rgb(22, 119, 255)')
    })

    it('text / link type 仅注入 color', () => {
      const wrapper = createShallowWrapper({ type: 'text', color: '#52c41a' })
      const style = wrapper.find('button').attributes('style') || ''
      expect(style).toContain('color: rgb(82, 196, 26)')
      expect(style).not.toContain('background-color')
      expect(style).not.toContain('border-color')
    })

    it('未传 color 不污染 style 属性', () => {
      const wrapper = createShallowWrapper({ type: 'primary' })
      // 没设置 style 时属性应为空或不存在
      const style = wrapper.find('button').attributes('style')
      expect(style === undefined || style === '').toBe(true)
    })

    it('color 在 <a>（href 设置）上同样生效', () => {
      const wrapper = createShallowWrapper({ href: 'https://example.com', color: '#ff7875' })
      const style = wrapper.find('a').attributes('style') || ''
      expect(style).toContain('color: rgb(255, 120, 117)')
    })
  })
})
