import { builtInIcons } from '@vaebe/ccui-icons'

const normalize = (name: string) => name.trim().replace(/[-_]/g, '').toLowerCase()
const icons = new Map(Object.entries(builtInIcons).map(([name, icon]) => [normalize(name), icon]))

export function resolveIcon(name: string) {
  return icons.get(normalize(name))
}
