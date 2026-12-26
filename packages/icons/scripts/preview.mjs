import { writeFileSync, readdirSync } from 'node:fs'
import { h } from 'vue'
import { renderToString } from 'vue/server-renderer'

const labels = {
  ArrowUp: '发送',
  Stop: '停止生成',
  ChatAdd: '新对话',
  Branch: '创建分支',
  Copy: '复制回复',
  Retry: '重试',
}
const rows = []
for (const file of readdirSync('dist/icons')
  .filter((file) => file.endsWith('.js'))
  .sort((a, b) => a.localeCompare(b, 'en'))) {
  const [Icon] = Object.values(await import('@vaebe/ccui-icons/icons/' + file.slice(0, -3)))
  const name = Icon.displayName
  const buttons = [16, 18, 20, 24].map((size) =>
    h('button', { 'aria-label': labels[name] ?? name }, [h(Icon, { size })]),
  )
  const toolbar = await renderToString(h('div', buttons))
  rows.push(`<section><code>${name}</code>${toolbar}${toolbar}</section>`)
}
writeFileSync(
  'preview.html',
  `<!doctype html><meta charset="utf-8"><title>CCUI 图标预览</title>
<style>
section,div,button{display:flex;align-items:center;gap:8px}
code{width:180px}
div{padding:5px;color:#232326;background:#fafafa}
div+div{color:#fafafa;background:#232326}
button{justify-content:center;border:0;color:inherit;background:transparent;padding:0;width:28px;height:28px}
button:nth-child(n+3){width:36px;height:36px}
button:hover{background:#8883}
</style>
<h1>CCUI 图标</h1><p>每组依次为 16、18、20、24 px，按钮为 28、28、36、36 px。</p>
${rows.join('\n')}`,
)
