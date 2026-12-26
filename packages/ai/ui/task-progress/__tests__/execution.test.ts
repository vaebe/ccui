import { mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import { CcTerminal, CcCodeDiff, CcTaskPlan, CcExecutionTimeline, CcTaskProgress } from '@vaebe/ccui-ai'

it('requests stop once per running call and retains the partial result on confirmation', async () => {
  const task = mount(CcTaskProgress, { props: { callId: 'a', status: 'running', percent: 30, result: '第一页' } })
  for (let i = 0; i < 10; i++) await task.get('button').trigger('click')
  expect(task.emitted('stop')).toEqual([[{ callId: 'a', action: 'stop' }]])
  expect(task.text()).not.toContain('已停止')
  await task.setProps({ percent: 45 })
  expect(task.get('progress').element.value).toBe(45)
  await task.setProps({ status: 'stopped' })
  expect(task.text()).toContain('已停止')
  expect(task.text()).toContain('第一页')
  expect(task.find('button').exists()).toBe(false)
})
it('keeps failure details alongside a retry even when the plan changes', async () => {
  const plan = mount(CcTaskPlan, { props: { callId: 'a', steps: ['读取', '保存'] } })
  const first = { callId: 'a', title: '保存', status: 'failed', result: '只读' } as const
  const history = mount(CcExecutionTimeline, { props: { entries: [first] } })
  await plan.setProps({ callId: 'b', steps: ['另存为'] })
  expect(plan.text()).not.toContain('读取')
  await history.setProps({ entries: [first, { callId: 'b', title: '保存', status: 'success', result: '副本' }] })
  expect(history.findAll('li').map((i) => i.text())).toEqual([
    expect.stringMatching(/a.*失败.*只读/),
    expect.stringMatching(/b.*已完成.*副本/),
  ])
})
it('shows externally replaced output and diffs literally', async () => {
  const term = mount(CcTerminal, { props: { callId: 'a', output: 'start' } })
  const diff = mount(CcCodeDiff, { props: { callId: 'a', diff: '-old' } })
  await term.setProps({ output: 'start\n<img src=x>' })
  await diff.setProps({ diff: '-old\n+<b>end</b>\n' })
  expect(term.get('pre').element.textContent).toBe('start\n<img src=x>')
  expect(diff.get('pre').element.textContent).toBe('-old\n+<b>end</b>\n')
  expect(term.find('img').exists()).toBe(false)
  expect(diff.find('b').exists()).toBe(false)
})
