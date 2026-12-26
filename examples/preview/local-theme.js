{
  const local = document.querySelector('#local-theme')
  const layers = document.querySelectorAll('.local-layer')
  const syncTheme = () => {
    const selects = [...local.querySelectorAll('select')]
    document.querySelector('#current-theme').textContent = selects
      .map((select) => select.selectedOptions[0].text)
      .join(' · ')
    for (const select of selects) {
      for (const target of [local, ...layers]) {
        target.dataset[select.name] = select.value
      }
    }
  }
  syncTheme()
  local.addEventListener('change', syncTheme)
  for (const button of document.querySelectorAll('.local-layer [data-toggle]')) {
    button.addEventListener('click', () => {
      const select = local.querySelector('select[name=' + button.dataset.toggle + ']')
      select.selectedIndex = (select.selectedIndex + 1) % select.options.length
      syncTheme()
    })
  }

  const trigger = local.querySelector('[aria-haspopup=dialog]')
  const modal = document.querySelector('dialog.local-layer')
  trigger.addEventListener('click', () => modal.showModal())
}

{
  const motion = document.querySelector('#motion')
  motion.addEventListener('change', () => {
    document.documentElement.dataset.motion = motion.checked ? 'on' : 'off'
  })

  const toggle = document.querySelector('#toggle-generation')
  const status = document.querySelector('#local-theme [role=status]')
  const indicator = status.querySelector('span')
  toggle.addEventListener('click', () => {
    indicator.hidden = !indicator.hidden
    status.replaceChildren(indicator, indicator.hidden ? '已停止生成' : '正在生成摘要')
    toggle.textContent = indicator.hidden ? '重新生成' : '停止'
  })
}
