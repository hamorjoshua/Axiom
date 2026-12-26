import type { Action, Scenario } from './rules.ts'
export { limit } from './rules.ts'
export const id = 'axiom'
export const name = 'Axiom'
export const title = 'The Architect of Reality'
export const unit = 'Move'
export const goal =
  'Rewrite gravity on a five-by-five world. Guide every star into a golden orbit within ten moves.'
export const help =
  '<h3>Fill all the rings</h3><p>Each arrow moves every star in the same direction. Land on all the gold rings at once within ten moves. Stars can leave rings again. A dark block stops a star.</p>\n <h3>Two laws of motion</h3><p>Under Fall, stars slide to the edge, a block or another star. Under Drift, each travels at most one square. Stars in a line can follow each other. An arrow that would move nothing is disabled.</p>\n <h3>Rewrite</h3><p>Switch between Fall and Drift at the cost of one move. The new law stays until changed. Par is the shortest solution. Any win within ten counts.</p>'
export const lessons = [
  'Pull south. The top star slides to the bottom edge and lands on a ring.',
  'Pull east. The corner star stops the other one. It is fine to leave a ring.',
  'Rewrite Fall as Drift. This costs one move. Every star can now travel just one square at a time.',
  'Pull north. The dark block holds one star still. The other moves up one square.',
  'Pull west. The block now stops the right star while its partner glides into the last orbit.',
]
export const guide: Scenario = { walls: [13, 4, 18, 6, 11], stars: [2, 24], goals: [19, 22], par: 5 }
export const line: Action[] = [2, 1, 4, 0, 3]
// Practice starts partway through a separate scenario.
export const practice: { scenario: Scenario; prefix: Action[]; hint: string }[] = [
  {
    scenario: { walls: [24, 20, 18, 8, 3, 11], stars: [10, 21], goals: [12, 17], par: 5 },
    prefix: [0, 1, 2],
    hint: 'Two moves can finish this world. Check which law lets the stars stop short of the edge.',
  },
  {
    scenario: { walls: [2, 21, 11, 3, 12, 18], stars: [17, 20], goals: [1, 7], par: 5 },
    prefix: [3],
    hint: 'Look for a place to switch laws. A star already on a ring can move off it.',
  },
]
// Keep these in order. Case numbers identify local saves and playtest records.
// prettier-ignore
export const cases: Scenario[] = [
  {"walls":[23,2,18],"stars":[11,16],"goals":[6,14],"par":4},
  {"walls":[21,5,2,3,20],"stars":[4,8],"goals":[19,23],"par":4},
  {"walls":[19,3,2,20,24,1],"stars":[7,12],"goals":[10,16],"par":4},
  {"walls":[20,21,18,1],"stars":[0,19],"goals":[5,14],"par":4},
  {"walls":[22,19,15,21],"stars":[3,8],"goals":[6,13],"par":5},
  {"walls":[21,17,5,22,1,19],"stars":[15,24],"goals":[16,18],"par":5},
  {"walls":[14,21,16,6,4],"stars":[8,22],"goals":[7,11],"par":5},
  {"walls":[0,9,12,11,4,20],"stars":[2,3,14],"goals":[1,8,17],"par":6},
  {"walls":[5,20,16],"stars":[0,11,22],"goals":[9,14,15],"par":6},
  {"walls":[0,21,17,22,6],"stars":[2,23,24],"goals":[1,5,18],"par":6},
  {"walls":[10,19,20,5],"stars":[6,11,23],"goals":[9,18,24],"par":6},
  {"walls":[2,9,23,24],"stars":[1,10,12],"goals":[5,11,15],"par":7},
  {"walls":[9,6,4,19,20,16],"stars":[12,13,14],"goals":[2,7,17],"par":7},
  {"walls":[7,5,20,4,21,10],"stars":[9,11,12],"goals":[2,13,19],"par":7},
  {"walls":[14,3,0,13,18],"stars":[4,5,17],"goals":[6,7,21],"par":8},
  {"walls":[9,4,21],"stars":[10,22,24],"goals":[2,14,19],"par":8},
  {"walls":[17,13,9],"stars":[5,12,19],"goals":[8,21,23],"par":8},
  {"walls":[9,17,5,16],"stars":[7,8,21],"goals":[4,11,23],"par":8},
  {"walls":[21,4,7,13,5,8],"stars":[1,3,11],"goals":[18,20,23],"par":9},
  {"walls":[5,12,13,22,24],"stars":[2,14,15,20],"goals":[1,7,9,16],"par":9},
  {"walls":[8,5,12,1,2],"stars":[7,13,21,24],"goals":[3,4,10,15],"par":9},
  {"walls":[11,23,12],"stars":[3,10,21,22],"goals":[6,17,18,19],"par":10},
  {"walls":[16,7,6,3],"stars":[0,4,15,18],"goals":[2,13,22,24],"par":10},
  {"walls":[8,9,7,23,17,1],"stars":[6,14,16,24],"goals":[0,5,10,20],"par":10}
]
