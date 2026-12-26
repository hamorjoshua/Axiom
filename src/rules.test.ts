import assert from 'node:assert/strict'
import { test } from 'node:test'
import { guide, line, cases } from './content.ts'
import { initial, apply, legal, shift } from './rules.ts'
test('fall packs stars into a line, drift moves each by one and cannot wrap rows', () => {
  const s = initial({ ...guide, stars: [0, 1], walls: [4] })
  assert.deepEqual(shift(s, 1), [2, 3])
  assert.deepEqual(shift(apply(s, 4), 1), [1, 2])
  assert.deepEqual(shift({ ...s, stars: [5, 6] }, 3), [5, 6])
  assert.ok(!legal(s).includes(3))
})
test('a rewrite spends one move, and a winning move can land on turn ten', () => {
  const s = line.slice(0, -1).reduce(apply, initial(guide))
  assert.ok(s.drift)
  assert.equal(s.t, 5)
  assert.equal(apply({ ...s, t: 10 }, 3).status, 'won')
  assert.equal(apply({ ...s, t: 10 }, 4).status, 'lost')
})
test('breadth-first search verifies par on all 24 worlds', () => {
  for (const c of cases) {
    let layer = [initial(c)]
    const seen = new Set<string>()
    for (let depth = 1; depth <= c.par; depth++) {
      const next = []
      for (const s of layer)
        for (const a of legal(s)) {
          const u = apply(s, a)
          const key = u.stars.join() + ':' + u.drift
          if (!seen.has(key)) {
            seen.add(key)
            next.push(u)
          }
        }
      assert.equal(
        next.some((s) => s.status === 'won'),
        depth === c.par,
      )
      layer = next
    }
  }
})
