import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { collect } from './collect.mjs'
import { plan } from './plan.mjs'

const svg = readFileSync(new URL('../svg/actions/check.svg', import.meta.url), 'utf8')
const custom = (d) => svg.replace(/ d="[^"]+"/, ` d="${d}"`)

test('counts each semantic once across icon categories', () => {
  assert.equal(new Set(Object.values(plan).flat()).size, 200)
  const icons = collect([
    ['actions/check.svg', svg],
    ['assistant/chat.svg', custom('M3 4h12')],
  ])
  assert.deepEqual(
    icons.map(({ name, batch }) => [name, batch]),
    [
      ['Check', 'actions'],
      ['Chat', 'assistant'],
    ],
  )
})

test('rejects repeats, malformed paths, foreign markup and clipped strokes', () => {
  const duplicate = (file, source) =>
    collect([
      ['actions/check.svg', svg],
      [file, source],
    ])
  assert.throws(() => duplicate('actions/check.svg', custom('M3 3L9 9')), /duplicate name/)
  assert.throws(
    () =>
      collect([
        ['actions/check.svg', custom('M7 15H13')],
        ['assistant/chat.svg', custom('M7 15L13 15')],
      ]),
    /duplicate path/,
  )
  assert.throws(() => duplicate('assistant/chat.svg', custom('M2 2L3')), /chat.svg/)
  assert.throws(() => duplicate('assistant/chat.svg', svg.replace('<path', '<path onclick="alert()"')), /template/)
  assert.throws(() => duplicate('assistant/chat.svg', custom('M2 2Q12 45 22 2')), /bounds/)
  assert.doesNotThrow(() => duplicate('assistant/chat.svg', custom('M2 2Q12 27 22 2')))
})

test('a filled selection can reuse its own outline without adding another semantic', () => {
  const filled = svg.replace(/stroke="currentColor".*fill="none"/, 'fill="currentColor"')
  const icons = collect([
    ['actions/star.svg', svg],
    ['actions/star-filled.svg', filled],
  ])
  assert.deepEqual(
    icons.map((icon) => icon.filled),
    [false, true],
  )
  assert.throws(() => collect([['assistant/star.svg', svg]]), /unexpected batch/)
})
