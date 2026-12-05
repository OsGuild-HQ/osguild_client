import type { TermLine } from '../content/site'
import styles from './Terminal.module.css'

type TerminalProps = {
  lines: readonly TermLine[]
  /** `window` draws title-bar chrome; `inset` is the flat box used inside cards. */
  variant?: 'window' | 'inset'
  title?: string
  label: string
  className?: string
}

export function Terminal({ lines, variant = 'window', title, label, className }: TerminalProps) {
  const body = (
    <pre className={styles.body}>
      <code>
        {lines.map((line, i) => (
          <span key={i} className={styles.line}>
            {line.map((seg, j) => (
              <span key={j} className={seg.tone ? styles[seg.tone] : undefined}>
                {seg.t}
              </span>
            ))}
          </span>
        ))}
      </code>
    </pre>
  )

  if (variant === 'inset') {
    return (
      <figure className={[styles.inset, className].filter(Boolean).join(' ')} aria-label={label}>
        {body}
      </figure>
    )
  }

  return (
    <figure className={[styles.window, className].filter(Boolean).join(' ')} aria-label={label}>
      <div className={styles.chrome} aria-hidden="true">
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
        {title && <span className={styles.title}>{title}</span>}
      </div>
      {body}
    </figure>
  )
}
