import { describe, expect, it } from 'vitest'
import { componentMap, componentNames, Vue3CCUIResolver } from '../src'

function call(resolver: ReturnType<typeof Vue3CCUIResolver>, name: string) {
  return resolver.resolve(name) as { name?: string; from: string; sideEffects?: string } | undefined
}

describe('Vue3CCUIResolver — basics', () => {
  it('returns type=component', () => {
    expect(Vue3CCUIResolver().type).toBe('component')
  })

  it('resolves a top-level component (CcButton → CcButton)', () => {
    const result = call(Vue3CCUIResolver(), 'CcButton')
    expect(result).toMatchObject({
      name: 'CcButton',
      from: '@vaebe/ccui',
    })
  })

  it('resolves a sub-component (CcFormItem → CcFormItem) with parent style dir', () => {
    const result = call(Vue3CCUIResolver({ importStyle: 'scss' }), 'CcFormItem')
    expect(result).toMatchObject({
      name: 'CcFormItem',
      from: '@vaebe/ccui',
      sideEffects: '@vaebe/ccui/ui/form/src/form.scss',
    })
  })

  it('resolves Layout sub-components to their named exports', () => {
    const r = Vue3CCUIResolver({ importStyle: false })
    expect(call(r, 'CcHeader')).toMatchObject({ name: 'CcHeader', from: '@vaebe/ccui' })
    expect(call(r, 'CcFooter')).toMatchObject({ name: 'CcFooter', from: '@vaebe/ccui' })
    expect(call(r, 'CcSider')).toMatchObject({ name: 'CcSider', from: '@vaebe/ccui' })
    expect(call(r, 'CcContent')).toMatchObject({ name: 'CcContent', from: '@vaebe/ccui' })
  })

  it('returns undefined for unknown names', () => {
    expect(call(Vue3CCUIResolver(), 'CUnknownComponent')).toBeUndefined()
  })

  it('returns undefined for names without the prefix', () => {
    expect(call(Vue3CCUIResolver(), 'CButton')).toBeUndefined()
    expect(call(Vue3CCUIResolver(), 'Button')).toBeUndefined()
    expect(call(Vue3CCUIResolver(), 'AButton')).toBeUndefined()
  })
})

describe('Vue3CCUIResolver — importStyle', () => {
  it("'css' imports the global bundle (default)", () => {
    const result = call(Vue3CCUIResolver(), 'CcButton')
    expect(result?.sideEffects).toBe('@vaebe/ccui/style.css')
  })

  it("'css' returns the same bundle for every component (so it dedupes)", () => {
    const r = Vue3CCUIResolver({ importStyle: 'css' })
    expect(call(r, 'CcButton')?.sideEffects).toBe('@vaebe/ccui/style.css')
    expect(call(r, 'CcTable')?.sideEffects).toBe('@vaebe/ccui/style.css')
    expect(call(r, 'CcForm')?.sideEffects).toBe('@vaebe/ccui/style.css')
  })

  it("'scss' imports the per-component source file", () => {
    const r = Vue3CCUIResolver({ importStyle: 'scss' })
    expect(call(r, 'CcButton')?.sideEffects).toBe('@vaebe/ccui/ui/button/src/button.scss')
    expect(call(r, 'CcAutoComplete')?.sideEffects).toBe('@vaebe/ccui/ui/auto-complete/src/auto-complete.scss')
  })

  it("'scss' shares the parent dir for sub-components", () => {
    const r = Vue3CCUIResolver({ importStyle: 'scss' })
    expect(call(r, 'CcCol')?.sideEffects).toBe('@vaebe/ccui/ui/grid/src/grid.scss')
    expect(call(r, 'CcRow')?.sideEffects).toBe('@vaebe/ccui/ui/grid/src/grid.scss')
    expect(call(r, 'CcText')?.sideEffects).toBe('@vaebe/ccui/ui/typography/src/typography.scss')
    // CcTable sub-components share the table dir (their own dirs ship no .scss).
    expect(call(r, 'CcTableColumn')?.sideEffects).toBe('@vaebe/ccui/ui/table/src/table.scss')
    expect(call(r, 'CcTableColumnGroup')?.sideEffects).toBe('@vaebe/ccui/ui/table/src/table.scss')
    expect(call(r, 'CcTableSummary')?.sideEffects).toBe('@vaebe/ccui/ui/table/src/table.scss')
    // ButtonGroup falls back to the button dir (sibling button-group.scss is
    // not addressable by the `<dir>/src/<dir>.scss` resolver template).
    expect(call(r, 'CcButtonGroup')?.sideEffects).toBe('@vaebe/ccui/ui/button/src/button.scss')
    // CheckableTagGroup shares the checkable-tag dir with CheckableTag.
    expect(call(r, 'CcCheckableTagGroup')?.sideEffects).toBe('@vaebe/ccui/ui/checkable-tag/src/checkable-tag.scss')
  })

  it("'scss' resolves stand-alone sub-component dirs to their own .scss", () => {
    const r = Vue3CCUIResolver({ importStyle: 'scss' })
    // These sub-components live in their own directory which ships its own
    // <dir>.scss — so they resolve to that file, not the parent's.
    expect(call(r, 'CcBadgeRibbon')?.sideEffects).toBe('@vaebe/ccui/ui/badge-ribbon/src/badge-ribbon.scss')
    expect(call(r, 'CcCardMeta')?.sideEffects).toBe('@vaebe/ccui/ui/card-meta/src/card-meta.scss')
    expect(call(r, 'CcImagePreview')?.sideEffects).toBe('@vaebe/ccui/ui/image-preview/src/image-preview.scss')
    expect(call(r, 'CcInputOtp')?.sideEffects).toBe('@vaebe/ccui/ui/input-otp/src/input-otp.scss')
    expect(call(r, 'CcInputSearch')?.sideEffects).toBe('@vaebe/ccui/ui/input-search/src/input-search.scss')
    expect(call(r, 'CcSkeletonNode')?.sideEffects).toBe('@vaebe/ccui/ui/skeleton-node/src/skeleton-node.scss')
    expect(call(r, 'CcSpaceCompact')?.sideEffects).toBe('@vaebe/ccui/ui/space-compact/src/space-compact.scss')
    expect(call(r, 'CcTextarea')?.sideEffects).toBe('@vaebe/ccui/ui/textarea/src/textarea.scss')
  })

  it('false omits sideEffects entirely', () => {
    const result = call(Vue3CCUIResolver({ importStyle: false }), 'CcButton')
    expect(result).toMatchObject({ name: 'CcButton', from: '@vaebe/ccui' })
    expect(result?.sideEffects).toBeUndefined()
  })
})

describe('Vue3CCUIResolver — options', () => {
  it('exclude string skips matching names', () => {
    const r = Vue3CCUIResolver({ exclude: 'CcButton' })
    expect(call(r, 'CcButton')).toBeUndefined()
    expect(call(r, 'CcInput')).toMatchObject({ name: 'CcInput' })
  })

  it('exclude regex skips matching names', () => {
    const r = Vue3CCUIResolver({ exclude: /^CcButton/ })
    expect(call(r, 'CcButton')).toBeUndefined()
    expect(call(r, 'CcButton3d')).toBeUndefined()
    expect(call(r, 'CcInput')).toMatchObject({ name: 'CcInput' })
  })

  it('exclude array combines string and regex', () => {
    const r = Vue3CCUIResolver({ exclude: ['CcInput', /^CcForm/] })
    expect(call(r, 'CcInput')).toBeUndefined()
    expect(call(r, 'CcForm')).toBeUndefined()
    expect(call(r, 'CcFormItem')).toBeUndefined()
    expect(call(r, 'CcButton')).toMatchObject({ name: 'CcButton' })
  })

  it('custom prefix', () => {
    const r = Vue3CCUIResolver({ prefix: 'X' })
    expect(call(r, 'CcButton')).toBeUndefined() // wrong prefix now
    // No XButton entry exists in the map → still undefined.
    expect(call(r, 'XButton')).toBeUndefined()
  })

  it('importFrom rewires the package name', () => {
    const r = Vue3CCUIResolver({ importFrom: 'my-vendored-ccui', importStyle: 'scss' })
    const result = call(r, 'CcButton')
    expect(result?.from).toBe('my-vendored-ccui')
    expect(result?.sideEffects).toBe('my-vendored-ccui/ui/button/src/button.scss')
  })

  it('cssBundlePath override (absolute-style path)', () => {
    const r = Vue3CCUIResolver({
      cssBundlePath: '@vaebe/ccui/dist/custom-style.css',
    })
    expect(call(r, 'CcButton')?.sideEffects).toBe('@vaebe/ccui/dist/custom-style.css')
  })

  it('cssBundlePath override (relative path is prefixed with package name)', () => {
    const r = Vue3CCUIResolver({ cssBundlePath: 'theme/full.css' })
    expect(call(r, 'CcButton')?.sideEffects).toBe('@vaebe/ccui/theme/full.css')
  })
})

describe('Vue3CCUIResolver — coverage of the component map', () => {
  it('component map and exported names stay in sync', () => {
    // 数字硬编码每次新增/删除 sub-component 都要同步改，太脆。改成做自一致性
    // 校验 + 维护一个下限，发现明显漂移再人工对账。
    expect(componentNames).toEqual(Object.keys(componentMap))
    expect(componentNames.length).toBeGreaterThanOrEqual(80)
    expect(new Set(componentNames).size).toBe(componentNames.length)
  })

  it('every entry resolves with default options', () => {
    const r = Vue3CCUIResolver()
    for (const name of componentNames) {
      const result = call(r, name)
      expect(result, `failed to resolve ${name}`).toBeDefined()
      expect(result?.from).toBe(componentMap[name]!.packageName)
      expect(result?.name).toBe(componentMap[name]!.exportName)
    }
  })

  it('every styleDir maps to a non-empty kebab-case string', () => {
    for (const [name, entry] of Object.entries(componentMap)) {
      expect(entry.styleDir, `${name} styleDir`).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    }
  })
})

it('resolves exact Cc names to the owning package and its styles', () => {
  const r = Vue3CCUIResolver()
  expect(call(r, 'CcButton')).toEqual({ name: 'CcButton', from: '@vaebe/ccui', sideEffects: '@vaebe/ccui/style.css' })
  expect(call(r, 'CcBubble')).toEqual({
    name: 'CcBubble',
    from: '@vaebe/ccui-ai',
    sideEffects: '@vaebe/ccui-ai/style.css',
  })
  expect(call(Vue3CCUIResolver({ importStyle: 'scss' }), 'CcBubble')?.sideEffects).toBe(
    '@vaebe/ccui-ai/ui/bubble/src/bubble.scss',
  )
  expect(call(r, 'CcSender')).toEqual({
    name: 'CcSender',
    from: '@vaebe/ccui-ai',
    sideEffects: '@vaebe/ccui-ai/style.css',
  })
  expect(call(Vue3CCUIResolver({ importStyle: 'scss' }), 'CcHeader')?.sideEffects).toBe(
    '@vaebe/ccui/ui/layout/src/layout.scss',
  )
  expect(call(r, 'CcMessage')).toBeUndefined()
  expect(call(r, 'CcSenderExtra')).toBeUndefined()
})
