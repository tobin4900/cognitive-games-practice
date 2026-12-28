import Equation from './Equation.jsx'

export default function Review({ puzzle, answer, correct }) {
  return (
    <div className="review-body">
      <p className="review-label">{answer ? 'Your answer' : 'Skipped'}</p>
      {answer && <Equation puzzle={puzzle} digits={answer} />}
      {!correct && (
        <>
          <p className="review-label">One valid answer</p>
          <Equation puzzle={puzzle} digits={puzzle.solution} />
        </>
      )}
    </div>
  )
}
