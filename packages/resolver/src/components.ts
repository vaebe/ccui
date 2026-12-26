import activeAi from '../../ai/ui/entries.json'
import manifest from '../../ccui/ui/shared/components.json'

export interface ComponentEntry {
  exportName: string
  packageName: string
  styleDir: string
  hasStyle?: boolean
}

interface Definition {
  dir: string
  reserved?: boolean
  legacy?: string
  styleDir?: string
  hasStyle?: boolean
  imperative?: boolean
  globalOnly?: string
}

export const componentMap: Record<string, ComponentEntry> = Object.create(null)
export const componentNames: string[] = []

for (const [packageName, definitions] of Object.entries(manifest.packages)) {
  for (const [name, definition] of Object.entries<Definition>(definitions)) {
    // Sender was reserved by the migration resolver before the package landed.
    if (packageName === '@vaebe/ccui-ai' && !definition.reserved && !activeAi.some((entry) => entry.name === name))
      continue
    if (definition.imperative || definition.globalOnly) continue
    const { legacy, dir, styleDir = dir, hasStyle } = definition
    componentNames.push(name)
    componentMap[name] = { exportName: name, packageName, styleDir, hasStyle }
    if (legacy) {
      componentMap[legacy] = { ...componentMap[name], exportName: name.slice(manifest.prefix.length) }
    }
  }
}
