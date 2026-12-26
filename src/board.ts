import {
  type State,
  type Scenario,
  type Action,
  apply,
  legal,
  initial,
  limit,
  moves,
  aligned,
} from './rules.ts'
import { box, small, cap, option, between, table } from './ui.ts'

const cellName = (i: number) => 'ABCDE'[i % 5]! + (Math.floor(i / 5) + 1)
const arrows = ['↑', '→', '↓', '←']
function controls(s: State, target?: number) {
  return box(
    moves
      .map((m, a) =>
        option(
          a,
          (a < 4 ? '<b aria-hidden="true">' + arrows[a] + '</b>' : '') + m,
          target,
          !legal(s).includes(a),
          'move',
        ),
      )
      .join(''),
    'directions',
  )
}

export const labels = { unitSuffix: ' max', journal: 'Moves', reference: 'Atlas', win: 'In alignment' }
export const extraRules =
  '<p>Use the arrow keys or the controls below the world. Press R to rewrite the law.</p>'
export const progress = (s: State) => 'Move ' + s.t + ' / ' + limit
const law = (s: State) => (s.drift ? 'Drift' : 'Fall')
const actionName = (s: State, a: number) => (a === 4 ? 'Rewrite' : law(s) + ' ' + moves[a])
const summary = (_: State, a: number, u: State) =>
  law(u) + ' · ' + u.stars.map(cellName).join(', ') + ' · ' + aligned(u) + ' in orbit'
function world(s: State) {
  const tiles = Array.from({ length: 25 }, (_, i) => {
    const star = s.stars.includes(i),
      ring = s.c.goals.includes(i),
      rock = s.c.walls.includes(i)
    const title =
      cellName(i) +
      ' · ' +
      (star && ring ? 'Aligned star' : ring ? 'Empty orbit' : star ? 'Star' : rock ? 'Block' : 'Clear')
    const shape = star
      ? '<svg class="star" viewBox="0 0 36 36"><path d="M18 0Q20 16 36 18Q20 20 18 36Q16 20 0 18Q16 16 18 0"/></svg>'
      : ''
    return (
      '<div role="img" aria-label="' +
      title +
      '" title="' +
      title +
      '" class="tile' +
      (rock ? ' block' : ring ? ' orbit' : '') +
      '">' +
      shape +
      '</div>'
    )
  })
  return box(tiles.join(''), 'map')
}
export function board(s: State, target?: number) {
  return (
    box(
      between('<h3>' + law(s) + '</h3>', cap(aligned(s) + ' / ' + s.stars.length + ' aligned')) +
        small((s.drift ? 'One square per pull.' : 'Slide as far as possible.') + ' Rewrite switches laws.'),
      'callout',
    ) +
    world(s) +
    controls(s, target) +
    box('Fill every gold ring · Par ' + s.c.par + ' · ' + (11 - s.t) + ' moves left', 'legend')
  )
}
export function reference(s: State) {
  return (
    '<h3>Opening world</h3>' +
    world(initial(s.c)) +
    table(
      ['Object', 'Squares'],
      [
        ['Start', s.c.stars.map(cellName).join(', ')],
        ['Now', s.stars.map(cellName).join(', ')],
        ['Orbits', s.c.goals.map(cellName).join(', ')],
        ['Blocks', s.c.walls.map(cellName).join(', ')],
      ],
    ) +
    '<p>Columns A–E run left to right. Rows 1–5 run top to bottom. Par for this world is ' +
    s.c.par +
    ' moves.</p>'
  )
}
export function result(s: State) {
  const over = s.t - s.c.par
  const reason =
    s.status === 'won'
      ? 'All ' +
        s.stars.length +
        ' stars aligned in ' +
        s.t +
        ' moves. ' +
        (over ? over + ' over par.' : 'A shortest solution.')
      : 'Out of moves with ' +
        aligned(s) +
        ' of ' +
        s.stars.length +
        ' stars in orbit. Try changing when you rewrite the law.'
  return { reason, details: world(s) }
}

export function history(c: Scenario, path: Action[]) {
  let s = initial(c)
  const rows = path.map((a) => {
    const next = apply(s, a)
    const entry = box(
      between(cap(progress(s)), '<b>' + actionName(s, a) + '</b>') + small(summary(s, a, next)),
    )
    s = next
    return entry
  })
  return rows.reverse().join('')
}

// Stars cannot pass one another. Match each by rank in its lane.
export function animateMove(from: State, to: State, a: Action) {
  if (a === 4 || to.status !== 'live') return
  const lane = (i: number) => (a % 2 === 0 ? i % 5 : Math.floor(i / 5))
  const tiles = document.querySelectorAll('.map .tile')
  to.stars.forEach((end) => {
    const index = to.stars.filter((i) => lane(i) === lane(end)).indexOf(end)
    const start = from.stars.filter((i) => lane(i) === lane(end))[index]!
    if (start === end) return
    const tile = tiles[end]!
    const before = tiles[start]!.getBoundingClientRect(),
      after = tile.getBoundingClientRect()
    tile
      .querySelector('.star')!
      .animate(
        [
          { transform: 'translate(' + (before.x - after.x) + 'px,' + (before.y - after.y) + 'px)' },
          { transform: 'none' },
        ],
        { duration: 190, easing: 'ease-out' },
      )
  })
}
