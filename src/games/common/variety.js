export const MAX_IN_A_ROW = 2

const repeatsTooOften = (history, keys) =>
  history.length >= MAX_IN_A_ROW && keys.some((key, i) => history.slice(-MAX_IN_A_ROW).every((past) => past[i] === key))

export function createPicker(generate, keysOf = () => [], tries = 40) {
  let history = []
  return () => {
    let puzzle = generate()
    for (let i = 1; i < tries && repeatsTooOften(history, keysOf(puzzle)); i += 1) puzzle = generate()
    history = [...history, keysOf(puzzle)].slice(-MAX_IN_A_ROW)
    return puzzle
  }
}
