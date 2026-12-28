import Equation from './Equation.jsx'

const example = { operators: ['+', '*'], target: 23 }

export default function HowTo() {
  return (
    <>
      <ul>
        <li>Fill every blank with a digit from 1 to 9 so the equation is true.</li>
        <li>A digit can be used only once in an equation.</li>
        <li>× and ÷ are worked out before + and −. There are no brackets.</li>
        <li>If more than one answer works, any of them counts.</li>
        <li>Tap a blank to select it, then tap a digit. Tap the selected blank again to empty it.</li>
        <li>On a keyboard: 1 to 9, Backspace, arrow keys and Enter.</li>
      </ul>
      <h3>Example</h3>
      <div className="example">
        <Equation puzzle={example} />
        <p>One answer:</p>
        <Equation puzzle={example} digits={[5, 2, 9]} />
        <p>2 × 9 = 18 is worked out first, then 5 + 18 = 23.</p>
      </div>
      <h3>Levels</h3>
      <ul>
        <li>Easy: 3 blanks with + and −</li>
        <li>Medium: 4 blanks with +, − and ×</li>
        <li>Hard: 5 blanks with +, −, × and ÷</li>
      </ul>
    </>
  )
}
