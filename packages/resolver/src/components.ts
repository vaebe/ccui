import manifest from '../../ccui/ui/shared/components.json'

export interface ComponentEntry {
  exportName: string
  packageName: string
  styleDir: string
  hasStyle?: boolean
}

interface Definition {
  exportName?: string
  dir: string
  styleDir?: string
  hasStyle?: boolean
  imperative?: boolean
  globalOnly?: string
}

export const componentMap: Record<string, ComponentEntry> = Object.create(null)
export const componentNames: string[] = []

for (const [packageName, definitions] of Object.entries(manifest.packages)) {
  for (const [name, definition] of Object.entries<Definition>(definitions)) {
    if (definition.imperative || definition.globalOnly) continue
    const { dir, styleDir = dir, hasStyle } = definition
    componentNames.push(name)
    componentMap[name] = {
      exportName: definition.exportName ?? name.slice(manifest.prefix.length),
      packageName,
      styleDir,
      hasStyle,
    }
  }
}
