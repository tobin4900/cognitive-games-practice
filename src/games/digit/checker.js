export const OPERATOR_SYMBOLS = { '+': '+', '-': '−', '*': '×', '/': '÷' }

const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b))

const fraction = (num, den) => {
  const divisor = gcd(num, den) * Math.sign(den)
  return { num: num / divisor, den: den / divisor }
}

export function evaluate(digits, operators) {
  let sum = { num: 0, den: 1 }
  let term = { num: digits[0], den: 1 }
  let sign = 1
  const addTerm = () => {
    sum = fraction(sum.num * term.den + sign * term.num * sum.den, sum.den * term.den)
  }
  operators.forEach((operator, index) => {
    const value = digits[index + 1]
    if (operator === '*') term = fraction(term.num * value, term.den)
    else if (operator === '/') term = fraction(term.num, term.den * value)
    else {
      addTerm()
      sign = operator === '+' ? 1 : -1
      term = { num: value, den: 1 }
    }
  })
  addTerm()
  return sum
}

export function isComplete(answer) {
  return Array.isArray(answer) && answer.every((digit) => digit !== null)
}

export function check(puzzle, answer) {
  if (!isComplete(answer) || answer.length !== puzzle.operators.length + 1) return false
  if (!answer.every((digit) => Number.isInteger(digit) && digit >= 1 && digit <= 9)) return false
  if (new Set(answer).size !== answer.length) return false
  const result = evaluate(answer, puzzle.operators)
  return result.den === 1 && result.num === puzzle.target
}
