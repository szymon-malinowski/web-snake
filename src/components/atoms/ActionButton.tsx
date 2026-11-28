import type { ReactNode } from 'react'

export function ActionButton({ children, onClick, secondary = false }: { children: ReactNode; onClick: () => void; secondary?: boolean }) {
  return <button className={secondary ? undefined : undefined} onClick={onClick}>{children}</button>
}
