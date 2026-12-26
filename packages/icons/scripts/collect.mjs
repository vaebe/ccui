import { basename, dirname } from 'node:path'
import { SVGPathData } from 'svg-pathdata'
import { plan } from './plan.mjs'

const canvas = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="1em" height="1em">'
const outline = 'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"'

function readPath(svg, filled) {
  const path = svg.match(/ d="([^"]+)"/)?.[1]
  const paint = filled ? 'fill="currentColor"' : outline
  if (
    !path ||
    svg
      .trim()
      .replace(/>\s+</g, '><')
      .replace(/\s+\/>/g, '/>') !== `${canvas}<path d="${path}" ${paint}/></svg>`
  )
    throw new Error('invalid SVG template')
  const data = new SVGPathData(path).toAbs()
  if (data.commands[0]?.type !== SVGPathData.MOVE_TO) throw new Error('expected moveto')
  const { minX, minY, maxX, maxY } = data.getBounds()
  const margin = filled ? 0 : 0.9
  if (
    ![minX, minY, maxX, maxY].every((n) => Number.isFinite(n) && n >= margin && n <= 24 - margin) ||
    (minX === maxX && minY === maxY)
  )
    throw new Error('empty or outside bounds')
  return { path, key: data.normalizeHVZ().normalizeST().encode() }
}

export function collect(files) {
  const names = new Set()
  const paths = new Map()
  return files.map(([file, svg]) => {
    try {
      const slug = basename(file, '.svg')
      const base = slug.replace(/-filled$/, '')
      const filled = slug !== base
      const batch = Object.keys(plan).find((key) => plan[key].includes(base))
      if (!batch || !['.', batch].includes(dirname(file))) throw new Error('unexpected batch or name')
      const name = slug.replace(/(?:^|-)([a-z])/g, (_, letter) => letter.toUpperCase())
      if (names.has(name)) throw new Error('duplicate name')
      names.add(name)
      const { path, key } = readPath(svg, filled)
      if (paths.has(key) && paths.get(key) !== base) throw new Error('duplicate path of ' + paths.get(key))
      paths.set(key, base)
      return { name, batch, slug, path, filled }
    } catch (error) {
      throw new Error(`${file}: ${error.message}`, { cause: error })
    }
  })
}
