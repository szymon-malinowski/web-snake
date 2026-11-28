import type { Point } from '../../types'

export function MobileControls({ directions, onSteer }: { directions: Record<string, Point>; onSteer: (direction: Point) => void }) {
  return <div className="mobile-controls"><button onClick={() => onSteer(directions.ArrowUp)}>↑</button><div><button onClick={() => onSteer(directions.ArrowLeft)}>←</button><button onClick={() => onSteer(directions.ArrowDown)}>↓</button><button onClick={() => onSteer(directions.ArrowRight)}>→</button></div></div>
}
