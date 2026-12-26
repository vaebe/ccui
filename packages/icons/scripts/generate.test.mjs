import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { collect } from './collect.mjs'
import { plan } from './plan.mjs'

const svg = readFileSync(new URL('../../../docs-notes/design/icons/check.svg', import.meta.url), 'utf8')
const custom = (d) => svg.replace(/ d="[^"]+"/, ` d="${d}"`)

test('counts each semantic once across the sample and batch folders', () => {
  assert.equal(new Set(Object.values(plan).flat()).size, 200)
  const icons = collect([
    ['check.svg', svg],
    ['08/chat.svg', custom('M3 4h12')],
  ])
  assert.deepEqual(
    icons.map(({ name, batch }) => [name, batch]),
    [
      ['Check', '07'],
      ['Chat', '08'],
    ],
  )
})

test('rejects repeats, malformed paths, foreign markup and clipped strokes', () => {
  const duplicate = (file, source) =>
    collect([
      ['check.svg', svg],
      [file, source],
    ])
  assert.throws(() => duplicate('07/check.svg', custom('M3 3L9 9')), /duplicate name/)
  assert.throws(
    () =>
      collect([
        ['check.svg', custom('M7 15H13')],
        ['08/chat.svg', custom('M7 15L13 15')],
      ]),
    /duplicate path/,
  )
  assert.throws(() => duplicate('08/chat.svg', custom('M2 2L3')), /chat.svg/)
  assert.throws(() => duplicate('08/chat.svg', svg.replace('<path', '<path onclick="alert()"')), /template/)
  assert.throws(() => duplicate('08/chat.svg', custom('M2 2Q12 45 22 2')), /bounds/)
  assert.doesNotThrow(() => duplicate('08/chat.svg', custom('M2 2Q12 27 22 2')))
})

test('a filled selection can reuse its own outline without adding another semantic', () => {
  const filled = svg.replace(/stroke="currentColor".*fill="none"/, 'fill="currentColor"')
  const icons = collect([
    ['07/star.svg', svg],
    ['07/star-filled.svg', filled],
  ])
  assert.deepEqual(
    icons.map((icon) => icon.filled),
    [false, true],
  )
  assert.throws(() => collect([['08/star.svg', svg]]), /unexpected batch/)
})
