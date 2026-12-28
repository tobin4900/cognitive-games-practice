export const TEST_DURATION_MS = 5 * 60 * 1000

export const LEVELS = [
  { id: 'easy', label: 'Easy', points: 10 },
  { id: 'medium', label: 'Medium', points: 15 },
  { id: 'hard', label: 'Hard', points: 20 },
]

export function summarize(records, levelId) {
  const { points } = LEVELS.find((level) => level.id === levelId)
  const total = records.length
  const correct = records.filter((record) => record.correct).length
  const score = records.reduce((sum, record) => sum + Math.round(points * (record.credit ?? (record.correct ? 1 : 0))), 0)
  const timeMs = records.reduce((sum, record) => sum + record.timeMs, 0)
  return {
    total,
    correct,
    score,
    accuracy: total ? Math.round((correct / total) * 100) : 0,
    averageMs: total ? timeMs / total : 0,
  }
}

export function formatClock(ms) {
  const seconds = Math.max(0, Math.ceil(ms / 1000))
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}
