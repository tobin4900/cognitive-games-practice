import { SHAPES, directCandidates } from './geosudo/logic.js'
import { RULES } from './inductive/logic.js'
import { pieceCells } from './motion/logic.js'

const spot = (index, cols) => `row ${Math.floor(index / cols) + 1}, column ${(index % cols) + 1}`

const HINTS = {
  'digit-challenge': (puzzle) => {
    const at = puzzle.operators.findIndex((operator) => operator === '*' || operator === '/')
    const index = Math.max(0, at)
    return `One answer has ${puzzle.solution[index]} in blank ${index + 1}.`
  },
  'grid-challenge': (puzzle) => `The first dot was in row ${Math.floor(puzzle.dots[0] / puzzle.size) + 1}.`,
  'switch-challenge': (puzzle) => `${puzzle.options.find((_, i) => i !== puzzle.solution)} is not the code.`,
  'motion-challenge': (puzzle) => {
    const [move] = puzzle.solution
    const anchor = pieceCells(puzzle.grid, puzzle.cols, move.from)[0]
    return `From the start, move the piece at ${spot(anchor, puzzle.cols)} ${move.dir}.`
  },
  'geo-sudo': (puzzle) => {
    const wrong = directCandidates(puzzle).find((value) => value !== puzzle.solution)
    return wrong === undefined
      ? 'Look at the shapes already in the marked row and column.'
      : `It is not the ${SHAPES[wrong]}.`
  },
  'inductive-challenge': (puzzle) => `Look at ${RULES.find((rule) => rule.id === puzzle.ruleId).look}.`,
}

export function hintFor(slug, puzzle) {
  return HINTS[slug](puzzle)
}
