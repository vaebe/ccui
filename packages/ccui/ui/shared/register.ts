import type { App, Component } from 'vue'
import manifest from './components.json'

// 组件定义逐批改名，安装时仍允许两种 name。
const registrations = new Map<string, string[]>()
for (const [name, definition] of Object.entries<{ legacy?: string; imperative?: boolean }>(
  manifest.packages['@vaebe/ccui'],
)) {
  if (definition.imperative) continue
  const names = definition.legacy ? [name, definition.legacy] : [name]
  for (const alias of names) registrations.set(alias, names)
}

export function register(app: App, component: Component) {
  const names = component.name && registrations.get(component.name)
  if (!names) throw new Error(`Missing component registration: ${component.name}`)
  for (const name of names) app.component(name, component)
}
