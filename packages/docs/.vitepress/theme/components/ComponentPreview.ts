import { h, type VNode } from 'vue'

// Static illustrations keep the directory to one tab stop per link and never mount overlays.
const ink = 'var(--ink)'
const paper = 'var(--paper)'
const soft = 'var(--soft)'
const muted = 'var(--muted)'
const edge = 'var(--edge)'
const accent = '#5274cf'
const success = '#29936c'

export default function ComponentPreview({ slug }: { slug: string }) {
  const nodes: VNode[] = []
  function box(x: number, y: number, width: number, height: number, fill = paper, rx = 5, stroke = 'none') {
    nodes.push(h('rect', { x, y, width, height, rx, fill, stroke }))
  }
  function dot(cx: number, cy: number, r: number, fill = ink) {
    nodes.push(h('circle', { cx, cy, r, fill }))
  }
  function path(d: string, stroke = ink, width = 1.6, fill = 'none') {
    nodes.push(
      h('path', { d, stroke, fill, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }),
    )
  }
  function label(x: number, y: number, value: string, size = 11, fill = ink) {
    nodes.push(h('text', { x, y, fill, 'font-size': size, 'text-anchor': 'middle', 'font-weight': 500 }, value))
  }
  function bar(x: number, y: number, width: number, color = muted) {
    box(x, y, width, 4, color, 2)
  }
  function panel(x = 30, y = 14, w = 120, height = 68) {
    box(x, y, w, height, paper, 6, edge)
  }
  function tick(x: number, y: number, color = paper) {
    path(`M${x - 4} ${y}l3 3 5-6`, color)
  }
  function thumb(x: number, y: number, w: number, height: number) {
    box(x, y, w, height, '#dce6f8', 4)
    dot(x + w * 0.69, y + height * 0.3, height * 0.09, '#fff')
    path(
      `M${x + 3} ${y + height - 3}l${w * 0.31} -${height * 0.46} ${w * 0.22} ${height * 0.26} ${w * 0.16} -${height * 0.13} L${x + w - 3} ${y + height - 3}Z`,
      'none',
      0,
      '#829cd7',
    )
  }
  function rows(x = 42, y = 28, w = 94) {
    bar(x, y, w, muted)
    bar(x, y + 12, w * 0.74, soft)
    bar(x, y + 24, w * 0.9, soft)
  }
  function menu(x = 34, w = 112) {
    panel(x, 33, w, 56)
    for (let i = 0; i < 3; i++) {
      if (i === 1) box(x + 4, 53, w - 8, 15, soft, 3)
      bar(x + 11, 42 + i * 16, w * (i === 1 ? 0.5 : 0.6), i === 1 ? ink : muted)
    }
  }
  const three = [0, 1, 2]
  switch (slug) {
    case 'border-beam':
      panel(39, 25, 102, 46)
      path('M60 25H135Q141 25 141 31V44', accent, 2.5)
      dot(141, 44, 3, accent)
      label(90, 52, 'Preview')
      break
    case 'button':
      box(21, 34, 66, 28, ink, 7)
      label(54, 52, '确认', 12, paper)
      panel(94, 34, 65, 28)
      label(126, 52, '取消', 12)
      break
    case 'button-3d':
      box(49, 35, 82, 32, ink, 8)
      box(49, 29, 82, 32, paper, 8, ink)
      label(90, 49, 'Press', 13)
      break
    case 'checkable-tag':
      box(28, 37, 64, 22, ink, 6)
      tick(41, 48)
      label(67, 52, '设计', 11, paper)
      box(98, 37, 52, 22, soft)
      label(124, 52, '研发')
      break
    case 'dropdown':
    case 'auto-complete':
    case 'select':
      panel(34, 7, 112, 22)
      if (slug === 'auto-complete') {
        label(56, 22, 'Vue')
        path('M70 12v12', accent)
      } else {
        label(64, 22, slug === 'select' ? '默认值' : '更多操作', 10)
        path('M128 16l4 4 4-4')
      }
      menu()
      if (slug === 'select') tick(132, 60, ink)
      break
    case 'float-button':
      panel()
      rows(42, 27, 62)
      dot(136, 67, 16, ink)
      path('M130 67h12m-6-6v12', paper)
      break
    case 'icon':
      path(
        'M26 48C14 34 34 28 38 39C44 28 62 34 50 48L38 60Z M90 32Q92 46 105 48Q92 50 90 64Q88 50 75 48Q88 46 90 32Z M139 55L148 64',
        ink,
        2.1,
      )
      dot(132, 46, 12)
      dot(132, 46, 10, 'var(--vp-c-bg-soft)')
      break
    case 'tag':
      ;['Vue', 'CSS', 'TS'].forEach((s, i) => {
        box(21 + i * 48, 37, 42, 22, ['#d6f2e5', '#dce6fa', '#f9e7d0'][i])
        label(42 + i * 48, 52, s, 11, ['#176b50', '#305392', '#975624'][i])
      })
      break
    case 'typography':
      label(52, 60, 'Aa', 36)
      bar(90, 31, 60, ink)
      bar(90, 46, 49)
      bar(90, 59, 57)
      break
    case 'divider':
      path('M22 48h46m44 0h46', muted, 1)
      label(90, 52, '分隔')
      break
    case 'flex':
    case 'space':
    case 'space-compact':
      three.forEach((i) => {
        const compact = slug === 'space-compact'
        const height = slug === 'flex' ? 18 + i * 14 : 28
        box(
          28 + i * (compact ? 41 : 45),
          48 - height / 2,
          compact ? 41 : 34,
          height,
          i === 1 ? ink : soft,
          compact ? 1 : 5,
        )
        if (compact) label(48 + i * 41, 52, String(i + 1), 12, i === 1 ? paper : ink)
      })
      break
    case 'grid':
    case 'masonry':
      three.forEach((i) => {
        const height = slug === 'grid' ? 28 : [21, 39, 27][i]
        box(27 + i * 44, 18, 38, height, i === 1 ? muted : soft)
        box(27 + i * 44, 23 + height, 38, 55 - height, i === 0 ? muted : soft)
      })
      break
    case 'layout':
    case 'splitter':
      box(26, 17, 128, 62, soft)
      if (slug === 'layout') {
        box(26, 17, 128, 15, ink, 3)
        box(26, 36, 32, 43, muted, 3)
        box(62, 36, 92, 43, paper, 3, edge)
      } else {
        box(26, 17, 52, 62, muted)
        path('M81 17v62', paper, 6)
        path('M81 42v12', ink, 2)
      }
      break
    case 'affix':
      panel()
      rows(42, 46, 90)
      box(25, 13, 130, 21, ink)
      label(90, 27, '固定导航', 10, paper)
      break
    case 'anchor':
    case 'menu':
      panel(38, 10, 104, 76)
      if (slug === 'anchor') {
        path('M52 19v58', soft, 2)
        path('M52 39v18', ink, 2)
      } else box(44, 38, 92, 20, soft)
      three.forEach((i) => {
        if (slug === 'menu') box(52, 24 + i * 20, 8, 8, muted, 2)
        bar(68, 26 + i * 20, 44 + i * 5, i === 1 ? ink : muted)
      })
      break
    case 'breadcrumb':
      label(90, 52, '首页   /   项目   /   详情', 12)
      break
    case 'pagination':
    case 'input-otp':
      ;(slug === 'pagination' ? ['‹', '1', '2', '3', '›'] : ['6', '4', '8', '•', '•']).forEach((s, i) => {
        const active = i === 2 && slug === 'pagination'
        box(22 + i * 28, 35, 24, 26, active ? ink : paper, 5, edge)
        label(34 + i * 28, 52, s, 13, active ? paper : ink)
      })
      break
    case 'steps':
      path('M32 48h116', muted)
      three.forEach((i) => {
        dot(32 + i * 58, 48, 12, i === 2 ? soft : ink)
        if (i === 0) tick(32, 48)
        else label(32 + i * 58, 52, String(i + 1), 11, i === 2 ? ink : paper)
      })
      break
    case 'tabs':
    case 'segmented':
      if (slug === 'tabs') {
        path('M22 62h136', muted, 1)
        path('M26 62h32', ink, 2.5)
      } else {
        box(20, 31, 140, 34, soft, 8)
        box(23, 34, 43, 28, paper, 6)
      }
      ;['全部', '活动', '归档'].forEach((s, i) => label(44 + i * 46, 52, s))
      break
    case 'calendar':
    case 'date-picker':
    case 'range-picker':
      panel(35, 7, 110, 82)
      label(90, 24, '‹    2026.06    ›', 10)
      for (let i = 0; i < 21; i++) {
        const x = 48 + (i % 7) * 14,
          y = 38 + Math.floor(i / 7) * 18
        if (slug === 'range-picker' && i >= 8 && i <= 11) box(x - 7, y - 7, 14, 14, soft, 0)
        const selected = i === 8 || (slug === 'range-picker' && i === 11)
        if (selected) dot(x, y, 7)
        label(x, y + 3, String(i + 1), 8, selected ? paper : ink)
        if (slug === 'calendar' && [4, 12, 16].includes(i)) dot(x, y + 6, 1.6, accent)
      }
      break
    case 'cascader':
    case 'transfer':
      menu(18, 64)
      menu(98, 64)
      if (slug === 'cascader') {
        path('M69 57l3 3-3 3')
        label(90, 22, '设计  /  图标')
      } else {
        label(90, 23, '3 项             1 项')
        label(90, 64, '⇄')
      }
      break
    case 'check-box':
    case 'radio':
      three.forEach((i) => {
        const x = 29 + i * 46
        if (slug === 'radio') {
          dot(x, 48, 8, i === 0 ? ink : muted)
          dot(x, 48, 6, paper)
          if (i === 0) dot(x, 48, 4)
        } else {
          box(x - 7, 41, 14, 14, i === 0 ? ink : paper, 3, muted)
          if (i === 0) tick(x, 48)
        }
        bar(x + 12, 46, 18)
      })
      break
    case 'color-picker':
      panel(39, 15, 102, 66)
      for (let i = 0; i < 8; i++)
        for (let j = 0; j < 4; j++) box(47 + i * 11, 23 + j * 13, 9, 11, `hsl(${i * 43} 64% ${79 - j * 14}%)`, 2)
      tick(106, 54, 'white')
      break
    case 'form':
      ;[22, 45].forEach((y) => {
        bar(31, y + 6, 23)
        panel(62, y, 85, 16)
      })
      box(108, 67, 39, 14, ink, 4)
      break
    case 'input':
    case 'input-number':
    case 'input-search':
    case 'mentions':
      panel(23, 33, 134, 30)
      if (slug === 'input-number') {
        label(90, 52, '−           12           +', 13)
        path('M52 34v28M128 34v28', edge, 1)
      } else if (slug === 'input-search') {
        dot(41, 46, 6)
        dot(41, 46, 4.5, paper)
        path('M45 51l4 4')
        bar(60, 46, 50)
      } else if (slug === 'mentions') {
        label(67, 52, '@Alex', 12, accent)
        bar(94, 46, 48)
      } else {
        label(54, 52, 'Hello', 12)
        path('M72 40v16', accent)
      }
      break
    case 'rate':
      ;[0, 1, 2, 3, 4].forEach((i) => label(36 + i * 27, 55, '★', 22, i < 4 ? '#d99522' : muted))
      break
    case 'slider':
    case 'progress':
      box(24, 45, 132, 6, soft, 3)
      box(24, 45, 86, 6, ink, 3)
      if (slug === 'slider') {
        dot(110, 48, 8)
        dot(110, 48, 5, paper)
      } else label(90, 36, '65%')
      break
    case 'switch':
      ;[0, 1].forEach((i) => {
        box(34 + i * 62, 35, 50, 26, i ? muted : ink, 13)
        dot(i ? 109 : 71, 48, 10, paper)
      })
      break
    case 'textarea':
      panel()
      rows()
      path('M136 76l8-8m-3 8l3-3', muted)
      break
    case 'time-picker':
    case 'time-range-picker':
      panel(25, 32, 130, 32)
      label(90, 52, slug === 'time-picker' ? '◷   09 : 30 : 00' : '09:30  →  11:00', 12)
      break
    case 'tree':
    case 'tree-select':
      if (slug === 'tree-select') {
        panel(34, 6, 112, 20)
        bar(44, 14, 44)
        path('M128 14l4 4 4-4')
      }
      path('M52 38v40h17M52 58h17', muted, 1)
      dot(52, 38, 4)
      bar(63, 36, 51, ink)
      bar(74, 56, 58)
      bar(74, 76, 41)
      break
    case 'upload':
      panel()
      path('M90 51V27m-9 9 9-9 9 9M73 48v9h34v-9')
      label(90, 73, '上传文件', 10)
      break
    case 'avatar':
    case 'badge':
    case 'card-meta':
    case 'skeleton':
      if (slug === 'card-meta') panel(20, 21, 140, 54)
      if (slug === 'card-meta' || slug === 'skeleton') {
        dot(49, 48, 17, soft)
        bar(76, 38, 45)
        bar(76, 53, 66, soft)
        if (slug === 'skeleton') break
      }
      {
        const x = slug === 'card-meta' ? 49 : 90
        dot(x, 48, x === 90 ? 24 : 17, ink)
        dot(x, 43, 6, paper)
        path(`M${x - 10} 57q10-14 20 0Z`, paper, 1, paper)
      }
      if (slug === 'badge') {
        dot(108, 30, 10, '#d44949')
        label(108, 34, '8', 11, 'white')
      }
      break
    case 'badge-ribbon':
    case 'card':
      panel(38, 11, 104, 74)
      rows(49, 43, 76)
      bar(49, 25, 39, ink)
      if (slug === 'badge-ribbon') {
        box(108, 18, 39, 17, accent, 2)
        label(127, 30, 'NEW', 9, 'white')
      }
      break
    case 'carousel':
      box(17, 20, 146, 54, soft)
      thumb(45, 16, 90, 62)
      label(30, 50, '‹', 16)
      label(150, 50, '›', 16)
      three.forEach((i) => dot(80 + 10 * i, 86, 2, i === 1 ? ink : muted))
      break
    case 'collapse':
      panel()
      bar(45, 26, 55, ink)
      path('M128 26l4 4 4-4M130 66l4 4-4 4')
      bar(45, 43, 82, soft)
      path('M30 57h120', edge, 1)
      bar(45, 68, 52, ink)
      break
    case 'descriptions':
    case 'table':
    case 'table-column':
    case 'table-column-group':
    case 'table-summary':
      panel(27, 14, 126, 68)
      if (slug === 'descriptions') box(28, 15, 40, 66, soft, 2)
      else box(28, slug === 'table-summary' ? 65 : 15, 124, 16, soft, 2)
      if (slug.startsWith('table-column')) box(69, 15, slug === 'table-column' ? 42 : 83, 66, '#dce6fa', 2)
      for (let i = 0; i < 4; i++)
        three.forEach((j) =>
          bar(36 + j * 42, 21 + i * 17, j === 1 ? 25 : 21, slug.startsWith('table-column') && j === 1 ? accent : muted),
        )
      if (slug === 'table-column-group') box(71, 16, 79, 14, accent, 2)
      break
    case 'empty':
      path('M62 44l11-18h34l11 18v19H62Z', muted, 1.5, paper)
      path('M62 44h18l4 6h12l4-6h18', muted)
      label(90, 79, '暂无数据', 10)
      break
    case 'image':
    case 'image-preview':
    case 'skeleton-node':
      thumb(39, 15, 102, 66)
      if (slug === 'image-preview') {
        dot(90, 48, 16, '#202124')
        dot(88, 46, 6, 'white')
        dot(88, 46, 4.5, '#202124')
        path('M93 51l5 5', 'white')
      }
      if (slug === 'skeleton-node') box(39, 15, 102, 66, 'var(--soft)', 4)
      break
    case 'timeline':
      path('M46 22v52', muted)
      three.forEach((i) => {
        dot(46, 22 + i * 26, 5, i === 0 ? success : muted)
        bar(62, 20 + i * 26, 75 - i * 9, i === 0 ? ink : muted)
      })
      break
    case 'watermark':
      three.forEach((i) =>
        three.forEach((j) =>
          nodes.push(
            h(
              'text',
              { transform: `translate(${20 + i * 54} ${29 + j * 26}) rotate(-22)`, fill: muted, 'font-size': 11 },
              'CCUI',
            ),
          ),
        ),
      )
      break
    case 'alert':
    case 'message':
    case 'notification':
      if (slug === 'alert') {
        box(20, 32, 140, 32, '#d7f2e4')
        label(90, 52, '操作成功', 12, '#196641')
        label(146, 52, '×', 13, '#196641')
      }
      if (slug === 'message') {
        panel(37, 32, 106, 32)
        label(100, 52, '保存成功')
      }
      if (slug === 'notification') {
        panel(27, 18, 126, 60)
        bar(60, 33, 45, ink)
        bar(60, 51, 77)
        bar(60, 62, 54, soft)
        label(140, 37, '×')
      }
      {
        const x = slug === 'message' ? 56 : 42,
          y = slug === 'notification' ? 35 : 48
        dot(x, y, 8, success)
        tick(x, y, 'white')
      }
      break
    case 'drawer':
    case 'modal':
      box(20, 10, 140, 76, muted, 6)
      if (slug === 'drawer') {
        panel(86, 10, 74, 76)
        rows(96, 25, 50)
        box(119, 65, 30, 12, ink, 3)
      } else {
        panel(40, 20, 100, 56)
        bar(50, 31, 38, ink)
        bar(50, 45, 71, soft)
        box(100, 56, 30, 12, ink, 3)
        box(65, 56, 30, 12, soft, 3)
      }
      break
    case 'popconfirm':
    case 'popover':
    case 'tooltip':
      if (slug === 'tooltip') {
        box(50, 16, 80, 29, ink)
        label(90, 35, '文字提示', 11, paper)
      } else {
        panel(33, 7, 114, 45)
        bar(45, 17, 49, ink)
        bar(45, 28, 78, soft)
        if (slug === 'popconfirm') box(104, 36, 31, 10, ink, 3)
        else bar(45, 39, 52, soft)
      }
      {
        const color = slug === 'tooltip' ? ink : paper
        path(`M84 ${slug === 'tooltip' ? 44 : 51}l6 6 6-6Z`, color, 1, color)
      }
      panel(63, 64, 54, 21)
      bar(75, 73, 30)
      break
    case 'result':
      dot(90, 32, 17, success)
      path('M82 32l6 6 10-12', 'white', 2.5)
      label(90, 68, '提交成功', 13)
      bar(54, 77, 72, soft)
      break
    case 'spin':
      path('M90 28a20 20 0 1 1-20 20', soft, 5)
      path('M70 48a20 20 0 0 1 20-20', ink, 5)
      break
    case 'config-provider':
      three.forEach((i) => {
        bar(41, 26 + i * 20, 98, muted)
        dot([72, 113, 85][i], 28 + i * 20, 7)
      })
      break
    case 'util':
      label(90, 56, '{  ƒ(x)  }', 25)
      break
    case 'theme':
      dot(90, 48, 29, paper)
      path('M90 19a29 29 0 0 1 0 58Z', ink, 1, ink)
      dot(78, 48, 6, ink)
      dot(102, 48, 6, paper)
      break
  }
  return h('svg', { viewBox: '0 0 180 96', 'aria-hidden': true }, nodes)
}
