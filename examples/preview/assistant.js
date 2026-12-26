;(() => {
  const find = (selector) => document.querySelector('#assistant ' + selector)
  const form = find('form')
  const draft = find('textarea')
  const send = find('.ccui-primary')
  const command = find('#command')
  const tag = find('#tag')

  function resize() {
    draft.style.height = 'auto'
    draft.style.height = draft.scrollHeight + 'px'
    send.disabled = !draft.value.trim()
  }

  function closeCommand() {
    command.hidden = true
    draft.focus()
  }

  draft.oninput = () => {
    command.hidden = true
    resize()
  }
  draft.onkeydown = (event) => {
    if (event.isComposing) return
    if (event.key === '/' && tag.hidden && !command.hidden) {
      closeCommand()
    } else if (event.key === '/' && tag.hidden && /(^|\s)$/.test(draft.value.slice(0, draft.selectionStart))) {
      event.preventDefault()
      command.hidden = false
    } else if (event.key === 'Escape') {
      closeCommand()
    } else if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      if (!command.hidden) command.click()
      else if (!send.disabled) form.requestSubmit()
    }
  }
  command.onclick = () => {
    tag.hidden = false
    closeCommand()
  }
  tag.onclick = () => {
    tag.hidden = true
    draft.focus()
  }
  form.onsubmit = (event) => {
    event.preventDefault()
    find('.question').textContent = (tag.hidden ? '' : '/摘要 ') + draft.value.trim()
    draft.value = ''
    generate()
    tag.hidden = true
    closeCommand()
    resize()
  }
  const generation = find('#generation')
  let finish
  function generate() {
    clearTimeout(finish)
    generation.textContent = '整理中'
    generation.classList.add('generating')
    finish = setTimeout(() => {
      generation.textContent = '整理完成'
      generation.classList.remove('generating')
    }, 1600)
  }

  const minutes = find('#minutes')
  const expand = find('article button')
  expand.onclick = () => {
    minutes.hidden = !minutes.hidden
    expand.ariaExpanded = String(!minutes.hidden)
    expand.textContent = minutes.hidden ? '展开完整纪要' : '收起纪要'
  }
  const source = [
    '### 试用安排',
    '周三上午，小林准备两份不含真实客户信息的会议记录。一份只有三行决策，另一份包含六段讨论和一张跨周排期表。两份记录都刻意留下一项未指定负责人的任务，检查摘要是否把它标记为待确认。',
    '下午由小周主持试用。先请两位同事独立阅读，圈出自己负责的工作，再对照原始记录。遇到表述不清的地方，记下原句，保留上下文供周四讨论。',
    '| 时间 | 负责人 | 工作内容 | 核对方法 | 交付物 | 确认人 |\n|---|---|---|---|---|---|\n| 周三上午 | 小林 | 准备长短两份会议记录 | 检查匿名化结果 | 试用材料 | 小周 |\n| 周四下午 | 小周 | 汇总阅读反馈 | 逐条核对原句 | 修订清单 | 小林 |',
    '### 文件约定',
    '原始记录和整理后的摘要分开保存。文件名包含日期和主题，便于按时间查找。同一天有多次会议时，在主题后加上场次，避免覆盖已经确认的内容。下面是本次示例的目录结构。',
    '```json\n{"source":"meetings/weekly/notes.md","destination":"meetings/weekly/summary.md","overwrite":false,"include":["decisions","owners","dates"]}\n```',
    '### 会后复盘',
    '周五上午一起阅读修订稿。若两位同事对截止日期的理解仍有分歧，先向任务发起人确认，再更新排期表。没有明确答复的任务保留在待确认列表里，下周例会优先讨论。',
  ].join('\n\n')
  // Render only the fixed local sample. Pasted notes stay plain text.
  minutes.innerHTML = window.markdownit().render(source)
  for (const [selector, name] of [
    ['table', '排期表'],
    ['pre', '示例代码'],
  ]) {
    const content = minutes.querySelector(selector)
    const area = document.createElement('div')
    area.tabIndex = 0
    area.setAttribute('role', 'region')
    area.setAttribute('aria-label', name)
    content.replaceWith(area)
    area.append(content)
  }

  const tool = find('#save-summary')
  const status = tool.querySelector('[role=status]')
  const log = tool.querySelector('ol')
  const result = tool.querySelector('details')
  const progress = tool.querySelector('progress')
  const outcome = tool.querySelector('select')
  const [reject, approve, stop, retry, restart] = tool.querySelectorAll('button')

  function show(message, ...actions) {
    status.textContent = message
    outcome.disabled = !actions.includes(approve)
    for (const button of tool.querySelectorAll('button')) {
      button.hidden = !actions.includes(button)
      button.disabled = false
    }
  }
  function record(message) {
    const entry = document.createElement('li')
    entry.textContent = message
    log.append(entry)
  }
  function request(message, respond) {
    for (const button of tool.querySelectorAll('button')) button.disabled = true
    outcome.disabled = true
    status.textContent = message
    setTimeout(respond, 700)
  }
  function reset() {
    find('.draft').hidden = true
    result.hidden = true
    result.open = false
    show('等待授权', reject, approve)
  }
  reject.onclick = () =>
    request('等待授权确认', () => {
      record('已拒绝')
      show('已取消', restart)
    })
  approve.onclick = () =>
    request('等待授权确认', () => {
      record('已同意')
      show('执行中', stop)
      find('.draft').hidden = false
      progress.hidden = false
      progress.value = 20
      const timer = setInterval(() => {
        progress.value += 20
        if (progress.value < 100) return
        clearInterval(timer)
        progress.hidden = true
        if (outcome.value === '失败') {
          record('写入失败，请重试')
          show('失败', retry, restart)
        } else {
          record('已保存')
          result.hidden = false
          find('.draft').hidden = true
          show('成功', restart)
        }
      }, 1200)
      stop.onclick = () => {
        clearInterval(timer)
        record('已请求停止')
        request('等待停止确认', () => {
          progress.hidden = true
          record('已停止')
          show('已停止', restart)
        })
      }
    })
  retry.onclick = () =>
    request('等待重试确认', () => {
      record('重新申请授权')
      reset()
    })
  restart.onclick = () => {
    log.replaceChildren()
    reset()
  }
})()
