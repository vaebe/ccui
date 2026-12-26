import type { Locale } from '../config-provider/src/config-provider-types'

export const selectZhCN = { removeLabel: '移除', clearLabel: '清除', notFoundContent: '暂无数据' }

const zhCN: Locale = {
  locale: 'zh-CN',
  Modal: {
    okText: '确 定',
    cancelText: '取 消',
    justOkText: '知道了',
  },
  Popconfirm: {
    confirmText: '确 定',
    cancelText: '取 消',
  },
  Empty: {
    description: '暂无数据',
  },
  AutoComplete: { notFoundContent: '暂无数据' },
  Mentions: { notFoundContent: '暂无数据' },
  Cascader: { notFoundContent: '暂无数据' },
  TreeSelect: { notFoundContent: '暂无数据', searchPlaceholder: '搜索' },
  Layout: { expandSidebar: '展开侧边栏', collapseSidebar: '收起侧边栏' },
  Transfer: {
    itemUnit: '项',
    itemsUnit: '项',
    notFoundContent: '列表为空',
    searchPlaceholder: '请输入搜索内容',
    moveRight: '移到右侧',
    moveLeft: '移到左侧',
    prevPage: '上一页',
    nextPage: '下一页',
  },
  Select: selectZhCN,
  Pagination: {
    itemsPerPage: '条/页',
    jumpTo: '跳至',
    page: '页',
    prevPage: '上一页',
    nextPage: '下一页',
    total: '共 {total} 条',
    pagination: '分页',
  },
  Image: {
    loading: '加载中',
    error: '加载失败',
  },
  DatePicker: {
    placeholder: '请选择日期',
    rangePlaceholder: ['开始日期', '结束日期'],
    timePlaceholder: '请选择时间',
    weekdaysShort: ['日', '一', '二', '三', '四', '五', '六'],
    panelLabelFormat: 'YYYY 年 M 月',
    monthNamesShort: [
      '1 月',
      '2 月',
      '3 月',
      '4 月',
      '5 月',
      '6 月',
      '7 月',
      '8 月',
      '9 月',
      '10 月',
      '11 月',
      '12 月',
    ],
    quarterNames: ['一季度', '二季度', '三季度', '四季度'],
    weekFormat: '{weekYear} 年第 {weekNumber} 周',
    weekHeader: '周',
    now: '此刻',
    ok: '确定',
    prevYearLabel: '前一年',
    prevMonthLabel: '上个月',
    nextYearLabel: '后一年',
    nextMonthLabel: '下个月',
    clearLabel: '清除',
  },
  Calendar: {
    weekdaysShort: ['日', '一', '二', '三', '四', '五', '六'],
    prevMonthLabel: '上个月',
    nextMonthLabel: '下个月',
    todayLabel: '今天',
    monthFormat: 'YYYY 年 M 月',
  },
}

export default zhCN
