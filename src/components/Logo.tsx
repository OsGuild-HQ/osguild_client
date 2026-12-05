import type { CSSProperties } from 'react'
import { O_PATH, O_VIEWBOX } from './oPath'
import styles from './Logo.module.css'

type LogoProps = {
  /** Font size of the wordmark; the O symbol is sized to its cap height. */
  size?: number | string
  color?: string
  className?: string
}

export function Logo({ size = 30, color, className }: LogoProps) {
  const style: CSSProperties = { fontSize: size, color }
  return (
    <span
      role="img"
      aria-label="OSGuild"
      className={[styles.logo, className].filter(Boolean).join(' ')}
      style={style}
    >
      <svg viewBox={O_VIEWBOX} className={styles.mark} aria-hidden="true">
        <path fill="currentColor" fillRule="evenodd" d={O_PATH} />
      </svg>
      <span className={styles.word} aria-hidden="true">
        SGuild
      </span>
    </span>
  )
}

export function OMark({ className, size = 24 }: { className?: string; size?: number }) {
  return (
    <svg
      viewBox={O_VIEWBOX}
      width={size}
      height={(size * 156) / 164}
      className={className}
      aria-hidden="true"
    >
      <path fill="currentColor" fillRule="evenodd" d={O_PATH} />
    </svg>
  )
}
