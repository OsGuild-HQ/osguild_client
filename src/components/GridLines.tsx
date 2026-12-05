import type { CSSProperties } from 'react'
import styles from './GridLines.module.css'

type GridLinesProps = {
  tone?: 'dark' | 'light'
  opacity?: number
  /** Cell size in px; lines are centred on the section so they meet the layout's centre line. */
  cell?: number
  className?: string
}

/** Faint background grid. Place inside a `position: relative` parent. */
export function GridLines({ tone = 'dark', opacity = 0.06, cell, className }: GridLinesProps) {
  const style = {
    '--gl-color': tone === 'dark' ? `rgba(255,255,255,${opacity})` : `rgba(30,30,30,${opacity})`,
    ...(cell ? { '--gl-cell': `${cell}px` } : {}),
  } as CSSProperties
  return (
    <div
      className={[styles.grid, className].filter(Boolean).join(' ')}
      style={style}
      aria-hidden="true"
    />
  )
}
