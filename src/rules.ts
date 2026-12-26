export type Action = number
export type Status = 'live' | 'won' | 'lost'

export const limit = 10
export type Scenario = { walls: number[]; stars: number[]; goals: number[]; par: number }
export type State = { c: Scenario; t: number; stars: number[]; drift: boolean; status: Status }
export const moves = ['North', 'East', 'South', 'West', 'Rewrite']
export function initial(c: Scenario): State {
  return { c, t: 1, stars: c.stars.slice(), drift: false, status: 'live' }
}
export const aligned = (s: State) => s.stars.filter((i) => s.c.goals.includes(i)).length
// Settle from the leading edge so that two adjacent stars can move together.
export function shift(s: State, a: Action) {
  const d = [-5, 1, 5, -1][a]!
  const occupied = new Set(s.c.walls)
  const order = s.stars.slice().sort((x, y) => (d > 0 ? y - x : x - y))
  return order
    .map((from) => {
      let i = from
      while (i + d >= 0 && i + d < 25 && Math.abs(((i + d) % 5) - (i % 5)) <= 1 && !occupied.has(i + d)) {
        i += d
        if (s.drift) break
      }
      occupied.add(i)
      return i
    })
    .sort((x, y) => x - y)
}
export const legal = (s: State) =>
  s.status === 'live'
    ? [0, 1, 2, 3].filter((a) => shift(s, a).some((x, i) => x !== s.stars[i])).concat(4)
    : []
export function apply(s: State, a: Action): State {
  if (!legal(s).includes(a)) throw Error('Invalid law')
  const next: State = {
    ...s,
    stars: a === 4 ? s.stars.slice() : shift(s, a),
    drift: a === 4 ? !s.drift : s.drift,
  }
  if (aligned(next) === s.c.goals.length) next.status = 'won'
  else if (s.t === limit) next.status = 'lost'
  else next.t++
  return next
}
