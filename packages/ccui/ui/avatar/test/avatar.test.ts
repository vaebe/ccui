import { mount, shallowMount } from '@vue/test-utils'
import { describe, expect, it } from 'vite-plus/test'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { CcAvatar } from '../index'

const ns = useNamespace('avatar', true)
const styleClass = ns.e('style')

describe('avatar', () => {
  it('chinese name pick last two character', async () => {
    const wrapper = shallowMount(CcAvatar, {
      props: {
        name: '组件头像',
      },
    })
    expect(wrapper.find(styleClass).text()).toBe('头像')

    wrapper.unmount()
  })

  it('should only show one character when width less than 30', () => {
    const wrapper = shallowMount(CcAvatar, {
      props: {
        name: '组件头像',
        width: 25,
      },
    })
    expect(wrapper.find(styleClass).text()).toBe('组')

    wrapper.unmount()
  })

  it('one word name pick first two character', () => {
    const name = 'MyAvatar'
    const wrapper = shallowMount(CcAvatar, {
      props: {
        name,
      },
    })
    expect(wrapper.find(styleClass).text()).toBe('MY')

    wrapper.unmount()
  })

  it('display origin name when name length less than 2', () => {
    const wrapper = shallowMount(CcAvatar, {
      props: {
        name: 'A',
      },
    })

    expect(wrapper.find(styleClass).text()).toBe('A')

    wrapper.unmount()
  })

  it('renders image when imgSrc is provided', () => {
    const wrapper = mount(CcAvatar, {
      props: {
        imgSrc: 'https://example.com/avatar.jpg',
      },
    })

    expect(wrapper.find('img').exists()).toBe(true)
    expect(wrapper.find('img').attributes('src')).toBe('https://example.com/avatar.jpg')

    wrapper.unmount()
  })

  it('falls back to the display name when image fails to load', async () => {
    const wrapper = mount(CcAvatar, {
      props: {
        name: 'Avatar',
        imgSrc: 'https://example.com/avatar.jpg',
      },
    })

    // Simulate image error
    const img = wrapper.find('img')
    await img.trigger('error')
    await wrapper.vm.$nextTick()

    expect(wrapper.find(styleClass).text()).toBe('AV')
    expect(wrapper.find('img').exists()).toBe(false)

    wrapper.unmount()
  })

  it('shows default icon when no name or imgSrc is provided', () => {
    const wrapper = mount(CcAvatar, {
      props: {
        name: '',
      },
    })

    expect(wrapper.find('[aria-hidden=true] svg').exists()).toBe(true)

    wrapper.unmount()
  })

  it('applies round style when isRound is true', () => {
    const wrapper = mount(CcAvatar, {
      props: {
        name: 'Avatar',
        isRound: true,
      },
    })

    const span = wrapper.find('span')
    expect(span.attributes('style')).toContain('border-radius: 100%')

    wrapper.unmount()
  })

  it('applies square style when isRound is false', () => {
    const wrapper = mount(CcAvatar, {
      props: {
        name: 'Avatar',
        isRound: false,
      },
    })

    const span = wrapper.find('span')
    expect(span.attributes('style')).toContain('border-radius: 0')

    wrapper.unmount()
  })

  it('computes correct font size based on dimensions', () => {
    const wrapper = mount(CcAvatar, {
      props: {
        name: 'Avatar',
        width: 40,
        height: 40,
      },
    })

    const span = wrapper.find('span')
    // fontSize = minNum / 4 + 3 = 40 / 4 + 3 = 13
    expect(span.attributes('style')).toContain('font-size: 13px')

    wrapper.unmount()
  })

  it('uses custom text when provided', () => {
    const wrapper = mount(CcAvatar, {
      props: {
        name: 'Avatar',
        customText: 'CA',
      },
    })

    expect(wrapper.find(styleClass).text()).toBe('CA')

    wrapper.unmount()
  })

  it('renders custom text without requiring a name', () => {
    const wrapper = mount(CcAvatar, {
      props: { customText: 'VIP' },
    })

    expect(wrapper.find(styleClass).text()).toBe('VIP')
    expect(wrapper.find('[aria-hidden=true] svg').exists()).toBe(false)
    wrapper.unmount()
  })

  it('retries a replacement image after the previous source fails', async () => {
    const wrapper = mount(CcAvatar, {
      props: { name: 'Avatar', imgSrc: 'broken-image' },
    })

    await wrapper.find('img').trigger('error')
    expect(wrapper.find('img').exists()).toBe(false)

    await wrapper.setProps({ imgSrc: 'replacement-image' })
    expect(wrapper.find('img').attributes('src')).toBe('replacement-image')
    wrapper.unmount()
  })

  it('forwards native attributes to the avatar root', () => {
    const wrapper = mount(CcAvatar, {
      attrs: { id: 'profile-avatar', 'aria-label': '用户头像' },
    })

    expect(wrapper.attributes('id')).toBe('profile-avatar')
    expect(wrapper.attributes('aria-label')).toBe('用户头像')
    wrapper.unmount()
  })

  it('computes background color based on gender', () => {
    const wrapper = mount(CcAvatar, {
      props: {
        name: 'Avatar',
        gender: 'male',
      },
    })

    // Check that a background color class is applied
    expect(wrapper.find('span').classes()).toContain('ccui-avatar--background-1')

    wrapper.unmount()
  })

  describe('M-A2 classNames / styles 钩子', () => {
    it('classNames.root 注入到根节点', () => {
      const wrapper = mount(CcAvatar, {
        props: { name: 'A', classNames: { root: 'my-root' } },
      })
      expect(wrapper.find('.ccui-avatar').classes()).toContain('my-root')
      wrapper.unmount()
    })

    it('styles.root 注入到根节点 style', () => {
      const wrapper = mount(CcAvatar, {
        props: { name: 'A', styles: { root: { color: 'red' } } },
      })
      expect(wrapper.find('.ccui-avatar').attributes('style') || '').toContain('red')
      wrapper.unmount()
    })
  })
})
