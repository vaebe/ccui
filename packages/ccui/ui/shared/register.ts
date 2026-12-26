import type { App, Component } from 'vue'
import manifest from './components.json'

const registrations = new Set(
  Object.entries<{ dir: string; imperative?: boolean }>(manifest.packages['@vaebe/ccui'])
    .filter(([, entry]) => !entry.imperative)
    .map(([name]) => name),
)

export function register(app: App, component: Component) {
  const name = component.name
  if (!name || !registrations.has(name)) throw new Error(`Missing component registration: ${name}`)
  app.component(name, component)
}
