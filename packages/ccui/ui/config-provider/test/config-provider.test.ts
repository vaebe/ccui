import { CcSider } from '../../layout'
import { CcSelect } from '../../select'
import { CcTransfer } from '../../transfer'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'
import { CcEmpty } from '../../empty'
import { enUS, zhCN, jaJP, koKR } from '../../locale'
import { CcConfigProvider, useConfig } from '../index'

const ConsumerComp = defineComponent({
  name: 'TestConsumer',
  setup() {
    const cfg = useConfig()
    return () => h('div', { 'data-testid': 'consumer' }, JSON.stringify(cfg))
  },
})

describe('configProvider', () => {
  it('provides default config to descendants', () => {
    const wrapper = mount({
      components: { CcConfigProvider, ConsumerComp },
      template: `<CcConfigProvider><ConsumerComp /></CcConfigProvider>`,
    })
    const txt = wrapper.find('[data-testid="consumer"]').text()
    expect(txt).toContain('"prefixCls":"ccui"')
    expect(txt).toContain('"componentSize":"middle"')
  })

  it('overrides componentSize via props', () => {
    const wrapper = mount({
      components: { CcConfigProvider, ConsumerComp },
      template: `<CcConfigProvider component-size="small"><ConsumerComp /></CcConfigProvider>`,
    })
    expect(wrapper.find('[data-testid="consumer"]').text()).toContain('"componentSize":"small"')
  })

  it('propagates reactive prop changes to an existing consumer', async () => {
    const wrapper = mount(CcConfigProvider, {
      props: { componentSize: 'small' },
      slots: { default: () => h(ConsumerComp) },
    })
    expect(wrapper.find('[data-testid="consumer"]').text()).toContain('"componentSize":"small"')
    await wrapper.setProps({ componentSize: 'large' })
    await nextTick()
    expect(wrapper.find('[data-testid="consumer"]').text()).toContain('"componentSize":"large"')
  })

  it('preserves child attrs on the provider wrapper', () => {
    const wrapper = mount(CcConfigProvider, {
      attrs: { id: 'settings-root', 'data-audit': 'config' },
      slots: { default: 'x' },
    })
    expect(wrapper.attributes('id')).toBe('settings-root')
    expect(wrapper.attributes('data-audit')).toBe('config')
  })

  it('applies theme tokens as CSS variables', () => {
    const wrapper = mount(CcConfigProvider, {
      props: { theme: { token: { colorPrimary: '#ff0000' } } },
      slots: { default: '<span>x</span>' },
    })
    const style = wrapper.attributes('style') ?? ''
    expect(style).toContain('--ccui-color-primary')
    expect(style.toLowerCase()).toContain('#ff0000')
  })

  it('sets dir attribute for rtl', () => {
    const wrapper = mount(CcConfigProvider, {
      props: { direction: 'rtl' },
      slots: { default: 'x' },
    })
    expect(wrapper.attributes('dir')).toBe('rtl')
  })

  it('algorithm="dark" 在 wrapper 上加 .dark 类', () => {
    const wrapper = mount(CcConfigProvider, {
      props: { theme: { algorithm: 'dark' } },
      slots: { default: 'x' },
    })
    expect(wrapper.classes()).toContain('dark')
  })

  it('algorithm="default" 不加 .dark 类', () => {
    const wrapper = mount(CcConfigProvider, {
      props: { theme: { algorithm: 'default' } },
      slots: { default: 'x' },
    })
    expect(wrapper.classes()).not.toContain('dark')
  })

  it('algorithm="compact" 注入紧凑尺寸 CSS 变量', () => {
    const wrapper = mount(CcConfigProvider, {
      props: { theme: { algorithm: 'compact' } },
      slots: { default: 'x' },
    })
    const style = wrapper.attributes('style') ?? ''
    expect(style).toContain('--ccui-control-height: 24px')
    expect(style).toContain('--ccui-padding: 12px')
  })

  it('algorithm="compact" 与 token 同传时，用户 token 优先级更高', () => {
    const wrapper = mount(CcConfigProvider, {
      props: {
        theme: {
          algorithm: 'compact',
          // 用户显式覆盖 controlHeight，应胜过 compact 的默认 24px
          token: { controlHeight: '20px' },
        },
      },
      slots: { default: 'x' },
    })
    const style = wrapper.attributes('style') ?? ''
    expect(style).toContain('--ccui-control-height: 20px')
  })

  it('locale namespace 默认填 zhCN，user 部分覆盖时 namespace 内浅合并', () => {
    const Consumer = defineComponent({
      setup() {
        const cfg = useConfig()
        return () => h('div', { 'data-testid': 'c' }, JSON.stringify(cfg.locale))
      },
    })
    const wrapper = mount({
      components: { CcConfigProvider, Consumer },
      template: `<CcConfigProvider :locale="{ locale: 'custom', Modal: { okText: '是' } }"><Consumer /></CcConfigProvider>`,
    })
    const txt = wrapper.find('[data-testid="c"]').text()
    // user 覆盖的 okText 生效
    expect(txt).toContain('"okText":"是"')
    // 没覆盖的 cancelText 回退 zhCN '取 消'
    expect(txt).toContain('"cancelText":"取 消"')
    // 没覆盖的 namespace（Empty）整体回退 zhCN
    expect(txt).toContain('"description":"暂无数据"')
  })

  it('XL-5 切到 jaJP locale：注入的 ctx 走日文文案', () => {
    const Consumer = defineComponent({
      setup() {
        const cfg = useConfig()
        return () => h('div', { 'data-testid': 'c' }, JSON.stringify(cfg.locale))
      },
    })
    const wrapper = mount({
      components: { CcConfigProvider, Consumer },
      template: `<CcConfigProvider :locale="jaJP"><Consumer /></CcConfigProvider>`,
      setup: () => ({ jaJP }),
    })
    const txt = wrapper.find('[data-testid="c"]').text()
    expect(txt).toContain('"locale":"ja-JP"')
    expect(txt).toContain('"okText":"OK"')
    expect(txt).toContain('"cancelText":"キャンセル"')
    expect(txt).toContain('"todayLabel":"今日"')
  })

  it('XL-5 切到 koKR locale：注入的 ctx 走韩文文案', () => {
    const Consumer = defineComponent({
      setup() {
        const cfg = useConfig()
        return () => h('div', { 'data-testid': 'c' }, JSON.stringify(cfg.locale))
      },
    })
    const wrapper = mount({
      components: { CcConfigProvider, Consumer },
      template: `<CcConfigProvider :locale="koKR"><Consumer /></CcConfigProvider>`,
      setup: () => ({ koKR }),
    })
    const txt = wrapper.find('[data-testid="c"]').text()
    expect(txt).toContain('"locale":"ko-KR"')
    expect(txt).toContain('"okText":"확인"')
    expect(txt).toContain('"todayLabel":"오늘"')
  })
})

it('inherits language through a theme boundary and preserves explicit text and drafts', async () => {
  const wrapper = mount(CcConfigProvider, {
    slots: {
      default: () =>
        h(CcConfigProvider, { theme: { palette: 'clay' } }, () => [
          h(CcEmpty),
          h(CcEmpty, { description: 'My text' }),
          h('input'),
          'Original answer',
        ]),
    },
  })
  await wrapper.get('input').setValue('Unsent draft')
  for (const [locale, description] of [
    [zhCN, '暂无数据'],
    [enUS, 'No data'],
    [jaJP, 'データなし'],
    [koKR, '데이터 없음'],
    [{ locale: 'en-US', Empty: { description: undefined } }, '暂无数据'],
  ] as const) {
    await wrapper.setProps({ locale })
    expect(wrapper.text()).toContain(description)
    expect(wrapper.text()).toContain('My text')
    expect(wrapper.text()).toContain('Original answer')
    expect(wrapper.get('input').element.value).toBe('Unsent draft')
  }
})

it('preserves nested root customization and forwards effective settings for portals', () => {
  const wrapper = mount(CcConfigProvider, {
    props: {
      motion: false,
      theme: { mode: 'dark', token: { colorPrimary: '#123456' } },
      locale: { locale: 'en-US', Modal: { cancelText: undefined } },
      direction: 'rtl',
    },
    slots: {
      default: () =>
        h(
          CcConfigProvider,
          { class: 'panel', ui: { root: 'workspace' }, theme: { mode: 'light', token: { primary: '#567890' } } },
          () => h(ConsumerComp),
        ),
    },
  })
  const config = JSON.parse(wrapper.get('[data-testid=consumer]').text())
  expect(config.locale.Modal.cancelText).toBe('取 消')
  expect(config.scopeAttrs).toMatchObject({
    dir: 'rtl',
    'data-mode': 'light',
    'data-motion': 'off',
    style: { '--ccui-primary': '#567890' },
  })
  expect(config.scopeAttrs.style['--ccui-color-primary']).not.toBe('#123456')
  expect(wrapper.get('.panel').classes()).toContain('workspace')
})

it('updates action labels and transfer text when locale changes, preserving explicit text', async () => {
  const wrapper = mount(CcConfigProvider, {
    props: { locale: enUS },
    slots: {
      default: () => [
        h(CcSider, { collapsible: true }),
        h(CcSelect, { multiple: true, clearable: true, modelValue: ['a'], options: [{ label: 'A', value: 'a' }] }),
        h(CcTransfer, {
          showSearch: true,
          pagination: 1,
          dataSource: [{ key: 'a' }, { key: 'b' }],
          locale: { itemsUnit: 'records' },
        }),
      ],
    },
  })
  const labels = () => wrapper.findAll('button,[role=button]').map((button) => button.attributes('aria-label'))
  expect(labels()).toEqual(
    expect.arrayContaining([
      'Collapse sidebar',
      'Remove',
      'Clear',
      'Previous Page',
      'Next Page',
      'Move right',
      'Move left',
    ]),
  )
  expect(wrapper.text()).toContain('2 records')
  expect(wrapper.text()).toContain('No data')
  const search = wrapper.get('.ccui-transfer input[placeholder]')
  expect(search.attributes('placeholder')).toBe('Search')
  await search.setValue('a')
  expect(wrapper.text()).toContain('1 item')
  await search.setValue('')
  await wrapper.get('[aria-expanded][role=button]').trigger('click')
  await wrapper.setProps({ locale: jaJP })
  expect(labels()).toEqual(expect.arrayContaining(['サイドバーを展開', '削除', 'クリア', '前のページ', '次のページ']))
  expect(wrapper.text()).toContain('2 records')
  expect(wrapper.text()).toContain('データなし')
  expect(search.attributes('placeholder')).toBe('検索')
  await wrapper.setProps({ locale: koKR })
  expect(search.attributes('placeholder')).toBe('검색')
  await wrapper.setProps({ locale: { locale: 'custom' } })
  expect(search.attributes('placeholder')).toBe('请输入搜索内容')
  expect(labels()).toEqual(expect.arrayContaining(['展开侧边栏', '移除', '清除', '上一页', '下一页']))
})
