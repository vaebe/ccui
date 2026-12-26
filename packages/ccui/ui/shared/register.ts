import type { App, Component } from 'vue'

// The entry audit checks manifest membership at build time. Keep leaf imports independent.
export function register(app: App, component: Component) {
  const name = component.name
  if (!name || !name.startsWith('Cc')) throw new Error(`Missing component registration: ${name}`)
  app.component(name, component)
}
