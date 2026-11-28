import type { ReactNode } from 'react'
import { StatusMessage } from '../molecules/StatusMessage'

export function GameBoard({ cells, message }: { cells: ReactNode; message: { title: string; subtitle: string; visible: boolean } }) {
  return <div className="board-wrap"><div className="board" aria-label="Snake game board">{cells}</div>{message.visible && <StatusMessage title={message.title} subtitle={message.subtitle} />}</div>
}
