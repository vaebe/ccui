import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import { useNamespace } from '../../shared/hooks/use-namespace'
import { Descriptions, DescriptionsItem } from '../index'

const ns = useNamespace('descriptions', true)

describe('descriptions', () => {
  it('renders items via items prop', () => {
    const wrapper = mount(Descriptions, {
      props: {
        column: 3,
        items: [
          { label: 'Name', value: 'Alice' },
          { label: 'Age', value: 28 },
          { label: 'City', value: 'Beijing' },
        ],
      },
    })
    expect(wrapper.findAll(ns.e('label')).length).toBe(3)
    expect(wrapper.text()).toContain('Alice')
    expect(wrapper.text()).toContain('Beijing')
  })

  it('renders title and extra', () => {
    const wrapper = mount(Descriptions, {
      props: {
        title: 'User Info',
        extra: 'Edit',
        items: [{ label: 'A', value: 'B' }],
      },
    })
    expect(wrapper.find(ns.e('title')).text()).toBe('User Info')
    expect(wrapper.find(ns.e('extra')).text()).toBe('Edit')
  })

  it('applies bordered modifier', () => {
    const wrapper = mount(Descriptions, {
      props: {
        bordered: true,
        items: [{ label: 'A', value: 'B' }],
      },
    })
    expect(wrapper.find(ns.m('bordered')).exists()).toBe(true)
  })

  it('respects column count', () => {
    const wrapper = mount(Descriptions, {
      props: {
        column: 2,
        items: [
          { label: 'A', value: '1' },
          { label: 'B', value: '2' },
          { label: 'C', value: '3' },
        ],
      },
    })
    expect(wrapper.findAll(ns.e('row')).length).toBe(2)
  })

  it('renders vertical layout with separate label and content rows', () => {
    const wrapper = mount(Descriptions, {
      props: {
        layout: 'vertical',
        column: 2,
        items: [
          { label: 'A', value: '1' },
          { label: 'B', value: '2' },
        ],
      },
    })
    // vertical adds class modifier
    expect(wrapper.find(ns.m('vertical')).exists()).toBe(true)
    // each "row" of items in vertical layout renders 2 <tr> (label+content)
    expect(wrapper.findAll(ns.e('row')).length).toBe(2)
  })

  it('honors item span (last item fills remaining columns)', () => {
    const wrapper = mount(Descriptions, {
      props: {
        column: 3,
        items: [
          { label: 'A', value: '1' },
          { label: 'B', value: '2' },
        ],
      },
    })
    const lastCell = wrapper.findAll(ns.e('cell'))[1].element as HTMLTableCellElement
    expect(Number(lastCell.getAttribute('colspan'))).toBeGreaterThanOrEqual(2)
  })

  it('fills an incomplete middle row before a full-width item', () => {
    const wrapper = mount(Descriptions, {
      props: {
        column: 3,
        bordered: true,
        items: [
          { label: 'Order', value: '001', span: 2 },
          { label: 'Status', value: 'Sent' },
          { label: 'Name', value: 'Alice' },
          { label: 'Phone', value: '13800001234' },
          { label: 'Address', value: 'Beijing', span: 3 },
        ],
      },
    })
    const rows = wrapper.findAll('tr')
    expect(rows.map((row) => row.findAll('td').map((cell) => cell.element.colSpan))).toEqual([[3, 1], [1, 3], [5]])
  })

  it('collects items from DescriptionsItem child slots', () => {
    const wrapper = mount(Descriptions, {
      props: { column: 2 },
      slots: {
        default: () => [
          h(DescriptionsItem, { label: 'A' }, { default: () => '1' }),
          h(DescriptionsItem, { label: 'B' }, { default: () => '2' }),
        ],
      },
    })
    expect(wrapper.findAll(ns.e('label')).length).toBe(2)
    expect(wrapper.text()).toContain('1')
    expect(wrapper.text()).toContain('2')
  })

  it('omits colon when colon=false', () => {
    const wrapper = mount(Descriptions, {
      props: {
        colon: false,
        items: [{ label: 'Name', value: 'Alice' }],
      },
    })
    expect(wrapper.find(ns.e('label')).text()).toBe('Name')
  })

  it('renders nothing in header when no title/extra/slots', () => {
    const wrapper = mount(Descriptions, {
      props: { items: [{ label: 'A', value: '1' }] },
    })
    expect(wrapper.find(ns.e('header')).exists()).toBe(false)
  })

  it.each([0, -1, 0.5, 1.5, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    'forwards attrs and clamps invalid grid value %s',
    (invalid) => {
      const wrapper = mount(Descriptions, {
        attrs: { id: 'details', 'aria-label': 'Details' },
        props: { column: invalid, items: [{ label: 'A', value: '1', span: invalid }] },
      })
      expect(wrapper.attributes('id')).toBe('details')
      expect(wrapper.attributes('aria-label')).toBe('Details')
      expect(wrapper.find('td').attributes('colspan')).toBe('1')
    },
  )

  it('floors finite fractional spans while preserving valid columns', () => {
    const wrapper = mount(Descriptions, {
      props: {
        column: 2.9,
        items: [
          { label: 'A', value: '1', span: 1.9 },
          { label: 'B', value: '2', span: 1 },
        ],
      },
    })
    expect(wrapper.findAll('td')[0].attributes('colspan')).toBe('1')
  })
})
