for (const select of document.querySelectorAll('#appearance select')) {
  select.addEventListener('change', () => {
    document.documentElement.dataset[select.name] = select.value
  })
}

const settings = document.querySelector('#settings')
const style = settings.querySelector('select')
const citations = settings.querySelector('[type=checkbox]')
const presets = settings.querySelector('#presets')
for (const button of presets.querySelectorAll('button')) {
  button.addEventListener('click', () => {
    style.value = button.value
    citations.checked = button.hasAttribute('data-citations')
    presets.hidePopover()
    settings.querySelector('[popovertarget]').focus()
  })
}

const dialog = settings.querySelector('dialog')
const summary = dialog.querySelector('p')
settings.querySelector('#save').addEventListener('click', () => {
  const title = settings.querySelector('[type=text]').value.trim() || '新对话'
  summary.textContent = [title, style.value, citations.checked ? '标注来源' : '不标注来源'].join(' · ')
  dialog.returnValue = ''
  dialog.showModal()
})
dialog.addEventListener('close', () => {
  if (dialog.returnValue === 'save') {
    settings.querySelector('[role=status]').textContent = '本次预览已保存 · ' + summary.textContent
  }
})
