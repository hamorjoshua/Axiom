// Node 24. No dependencies. This file does not enter the production bundle.
import * as r from '../src/rules.ts'
import { cases, guide, practice } from '../src/content.ts'
import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'
const { apply, initial, legal, limit } = r
const all = (n, f = (i) => i) => Array.from({ length: n }, (_, i) => f(i))
let seed = Number(process.argv[2]) >>> 0
assert(seed, 'Supply a positive nonzero seed')
function rand(n) {
  seed ^= seed << 13
  seed ^= seed >>> 17
  seed ^= seed << 5
  return (seed >>> 0) % n
}
function sample(n, k) {
  const bag = all(n)
  return all(k, () => bag.splice(rand(bag.length), 1)[0])
}
const choose = (arr) => arr[rand(arr.length)]
const sum = (xs) => xs.reduce((x, y) => x + y, 0)
// Find the shortest opening for a particular suffix policy. Retain one
// representative for each future-equivalent state at the same depth.
function handoff(c, policy = greedy) {
  const cache = new Map()
  function succeeds(s) {
    if (s.status !== 'live') return s.status === 'won'
    const key = s.t + '|' + signature(s)
    if (!cache.has(key)) cache.set(key, succeeds(apply(s, policy(s))))
    return cache.get(key)
  }
  let frontier = [initial(c)]
  for (let t = 0; t < limit; t++) {
    const next = new Map()
    let finish = false
    for (const s of frontier) {
      if (succeeds(s)) return t
      for (const a of legal(s)) {
        const u = apply(s, a)
        if (u.status === 'won') finish = true
        if (u.status === 'live') next.set(signature(u), u)
      }
    }
    if (finish) return t + 1
    frontier = [...next.values()]
  }
  throw Error('Unsolvable')
}
function best(s, score) {
  let top = -Infinity,
    action
  for (const a of legal(s)) {
    const v = score(s, a)
    if (v > top) {
      action = a
      top = v
    }
  }
  return action
}
const greedy = (s) => best(s, value)
function ahead(s, a) {
  const u = apply(s, a)
  if (u.status !== 'live') return u.status === 'won' ? 1e5 : -1e5
  return (
    value(s, a) +
    Math.max(
      ...legal(u).map((b) => {
        const end = apply(u, b).status
        return end === 'won' ? 1e4 : end === 'lost' ? -1e4 : value(u, b)
      }),
    )
  )
}
function route(c, policy) {
  let s = initial(c)
  while (s.status === 'live') s = apply(s, policy(s))
  return +(s.status === 'won')
}
const signature = (s) => s.stars + ':' + s.drift
const keyOf = (c) => [c.walls.slice().sort(), c.stars.slice().sort(), c.goals.slice().sort()].join('|')
const floor = 5
const value = (s, a) => r.aligned(apply(s, a))
const dist = (a, b) => Math.abs((a % 5) - (b % 5)) + Math.abs(Math.floor(a / 5) - Math.floor(b / 5))
const tactical = (s) =>
  best(s, (s, a) => {
    const u = apply(s, a)
    const closeness = (v) =>
      -sum(v.stars.map((star) => Math.min(...s.c.goals.map((g) => dist(star, g))))) + 3 * r.aligned(v)
    return closeness(u) + Math.max(0, ...legal(u).map((b) => closeness(apply(u, b)) + 10))
  })
function generate(i) {
  const n = 2 + rand(2),
    bag = sample(25, n + 4 + rand(4))
  const c = { walls: bag.slice(n), stars: bag.slice(0, n).sort((a, b) => a - b), goals: [-1], par: 0 }
  let layer = [{ s: initial(c), path: [], sw: 0 }]
  const goals = new Map()
  for (let d = 1; d <= 10; d++) {
    const next = new Map()
    for (const { s, path, sw } of layer)
      for (const a of legal(s)) {
        const u = apply(s, a),
          k = signature(u),
          cost = sw + Number(a === 4)
        const dest = String(u.stars)
        if (!goals.has(dest)) goals.set(dest, { goals: u.stars, path: [...path, a], min: cost })
        const point = goals.get(dest)
        point.min = Math.min(point.min, cost)
        if (!next.has(k) || next.get(k).sw > cost) next.set(k, { s: u, path: [...path, a], sw: cost })
      }
    layer = [...next.values()]
  }
  const picks = [...goals.values()].filter(
    (x) => x.path.length >= 7 && x.min >= (i % 4 === 3 ? 3 : 2) && !x.goals.some((j) => c.stars.includes(j)),
  )
  if (!picks.length) return
  const { goals: target, path, min } = choose(picks)
  c.goals = target
  c.par = path.length
  return { c, path, minSwitches: min }
}
const mode = process.argv[3] ?? 'blind'
assert(['build', 'blind'].includes(mode))
const rows = []
const seen = new Set(
  [...(mode === 'build' ? cases.slice(0, 24) : cases), guide, ...practice.map((x) => x.scenario)].map(keyOf),
)
const wanted = mode === 'blind' ? 24 : 12
let attempts = 0
while (rows.length < wanted) {
  if (++attempts > 200000) throw Error('Generation stalled')
  const x = generate(rows.length)
  if (!x || seen.has(keyOf(x.c))) continue
  const { c, path } = x
  assert.equal(path.reduce(apply, initial(c)).status, 'won')
  const cutoff = handoff(c)
  if (
    mode === 'build' &&
    (cutoff < floor ||
      route(c, tactical) ||
      route(c, (s) => best(s, ahead)) ||
      rows.some((y) => String(y.path) === String(path)))
  )
    continue
  seen.add(keyOf(c))
  rows.push({ ...x, cutoff })
}
// Selection is complete. All policies and suffix probes use identical cases.
for (const x of rows) {
  const { c, path } = x
  x.greedy = route(c, greedy)
  x.two = route(c, (s) => best(s, ahead))
  x.tactical = route(c, tactical)
  x.first = route(c, (s) => legal(s)[0])
  x.random = 0
  for (let i = 0; i < 100; i++) {
    const s = path.slice(0, -3).reduce(apply, initial(c))
    let u = s
    while (u.status === 'live') u = apply(u, choose(legal(u)))
    if (u.status === 'won') x.random++
  }
}
console.log({
  attempts,
  count: rows.length,
  hand: rows.map((x) => x.cutoff),
  wins: ['greedy', 'two', 'tactical', 'first', 'random'].map((k) => sum(rows.map((row) => row[k]))),
})
writeFileSync(
  new URL('./' + mode + '.json', import.meta.url),
  JSON.stringify({ seed: Number(process.argv[2]), attempts, rows }, null, 2) + '\n',
)
