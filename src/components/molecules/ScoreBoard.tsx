import { ScoreCard } from '../atoms/ScoreCard'

export function ScoreBoard({ score, best }: { score: string; best: string }) {
  return <div className="stats"><ScoreCard label="SCORE" value={score} /><ScoreCard label="BEST" value={best} /></div>
}
