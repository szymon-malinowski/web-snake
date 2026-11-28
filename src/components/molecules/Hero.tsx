import { ScoreBoard } from './ScoreBoard'

export function Hero({ score, best }: { score: string; best: string }) {
  return <section className="hero"><div><p className="eyebrow">ARCADE CLASSIC</p><h1>Stay sharp.<br /><em>Keep growing.</em></h1><p className="intro">Guide your snake, collect every morsel, and beat your best score.</p></div><ScoreBoard score={score} best={best} /></section>
}
