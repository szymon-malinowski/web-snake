import { useCallback, useEffect, useRef, useState } from 'react'
import { ControlsPanel } from './components/organisms/ControlsPanel'
import { GameBoard } from './components/organisms/GameBoard'
import { Footer } from './components/atoms/Footer'
import { Hero } from './components/molecules/Hero'
import { MobileControls } from './components/molecules/MobileControls'
import { TopBar } from './components/molecules/TopBar'
import type { Point } from './types'

const SIZE = 20
const FPS = 6
const START: Point[] = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }]
const DIRECTIONS: Record<string, Point> = { ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 }, ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 } }
const cloneStart = () => START.map((point) => ({ ...point }))
const formatScore = (score: number) => String(score).padStart(3, '0')

export function App() {
  const [snake, setSnake] = useState(cloneStart)
  const [food, setFood] = useState<Point>({ x: 15, y: 10 })
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => Number(localStorage.getItem('snake-best') ?? 0))
  const [status, setStatus] = useState('Ready to play')
  const [message, setMessage] = useState({ title: 'Ready when you are', subtitle: 'Press space or tap start to begin', visible: true })
  const [running, setRunning] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const direction = useRef<Point>({ x: 1, y: 0 })
  const queued = useRef<Point>({ x: 1, y: 0 })
  const runningRef = useRef(false)
  const frame = useRef<number | undefined>(undefined)
  const lastFrame = useRef(0)
  const elapsed = useRef(0)

  const reset = useCallback(() => { setSnake(cloneStart()); setFood({ x: 15, y: 10 }); setScore(0); direction.current = { x: 1, y: 0 }; queued.current = { x: 1, y: 0 }; setStatus('Ready to play'); setMessage({ title: 'Ready when you are', subtitle: 'Press space or tap start to begin', visible: true }) }, [])
  const end = useCallback(() => { runningRef.current = false; setRunning(false); setGameOver(true); setStatus('Game over'); setMessage({ title: 'Game over', subtitle: `Final score: ${score}`, visible: true }) }, [score])
  const move = useCallback(() => { setSnake((current) => { const head = { x: current[0].x + queued.current.x, y: current[0].y + queued.current.y }; direction.current = queued.current; const collision = head.x < 0 || head.y < 0 || head.x >= SIZE || head.y >= SIZE || current.some((part) => part.x === head.x && part.y === head.y); if (collision) { end(); return current }; const next = [head, ...current]; if (head.x === food.x && head.y === food.y) { setScore((value) => { const nextScore = value + 10; if (nextScore > best) { setBest(nextScore); localStorage.setItem('snake-best', String(nextScore)) }; return nextScore }); let nextFood: Point; do nextFood = { x: Math.floor(Math.random() * SIZE), y: Math.floor(Math.random() * SIZE) }; while (next.some((part) => part.x === nextFood.x && part.y === nextFood.y)); setFood(nextFood); return next }; next.pop(); return next }) }, [best, end, food])
  const toggle = useCallback(() => { if (runningRef.current) { runningRef.current = false; setRunning(false); setStatus('Paused'); setMessage({ title: 'Take a breath', subtitle: 'Press the button or space to resume', visible: true }) } else { if (gameOver) reset(); runningRef.current = true; setRunning(true); setGameOver(false); setStatus('Game in progress'); setMessage((value) => ({ ...value, visible: false })) } }, [gameOver, reset])
  const steer = useCallback((next: Point) => { if (next.x + direction.current.x === 0 && next.y + direction.current.y === 0) return; queued.current = next; if (!runningRef.current) toggle() }, [toggle])
  useEffect(() => { const onKey = (event: KeyboardEvent) => { if (event.code === 'Space') { event.preventDefault(); toggle(); return }; const next = DIRECTIONS[event.key] ?? DIRECTIONS[event.key.toLowerCase()]; if (next) { event.preventDefault(); steer(next) } }; document.addEventListener('keydown', onKey); return () => document.removeEventListener('keydown', onKey) }, [steer, toggle])
  useEffect(() => { const loop = (time: number) => { if (!runningRef.current) return; if (!lastFrame.current) lastFrame.current = time; elapsed.current += time - lastFrame.current; lastFrame.current = time; while (elapsed.current >= 1000 / FPS && runningRef.current) { move(); elapsed.current -= 1000 / FPS }; frame.current = requestAnimationFrame(loop) }; if (running) { lastFrame.current = 0; elapsed.current = 0; frame.current = requestAnimationFrame(loop) }; return () => cancelAnimationFrame(frame.current ?? 0) }, [move, running])

  const cells = Array.from({ length: SIZE * SIZE }, (_, index) => { const x = index % SIZE; const y = Math.floor(index / SIZE); const part = snake.findIndex((point) => point.x === x && point.y === y); return <div key={index} className={`cell ${part === 0 ? 'head' : part > 0 ? 'snake' : ''} ${food.x === x && food.y === y ? 'food' : ''}`} /> })
  return <main className="shell"><TopBar status={status} /><Hero score={formatScore(score)} best={formatScore(best)} /><section className="game-layout"><GameBoard cells={cells} message={message} /><ControlsPanel running={running} gameOver={gameOver} status={status} onToggle={toggle} onReset={reset} /></section><MobileControls directions={DIRECTIONS} onSteer={steer} /><Footer /></main>
}
