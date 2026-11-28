export function ControlsPanel({ running, gameOver, status, onToggle, onReset }: { running: boolean; gameOver: boolean; status: string; onToggle: () => void; onReset: () => void }) {
  const label = running ? 'Pause game' : gameOver ? 'Play again' : status === 'Paused' ? 'Resume game' : 'Start game'
  return <aside><div className="panel-heading"><span>CONTROLS</span><small>KEYBOARD</small></div><div className="control-list"><p><kbd>↑</kbd>Move up</p><p><kbd>↓</kbd>Move down</p><p><kbd>←</kbd>Move left</p><p><kbd>→</kbd>Move right</p><p><kbd>SPACE</kbd>Pause game</p></div><button id="start" onClick={onToggle}>{label} <b>→</b></button><button id="restart" onClick={onReset}>Restart</button></aside>
}
