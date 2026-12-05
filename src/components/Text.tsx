import type { ReactNode } from 'react'
import styles from './Text.module.css'

type Props = { children: ReactNode; className?: string }

const cx = (...c: Array<string | false | undefined>) => c.filter(Boolean).join(' ')

/** Mono uppercase label used above headings and in metadata. */
export function Eyebrow({ children, className, small = false }: Props & { small?: boolean }) {
  return <span className={cx(styles.eyebrow, small && styles.small, className)}>{children}</span>
}

/** Outlined mono chip. Inherits colour from its parent. */
export function Tag({ children, className }: Props) {
  return <span className={cx(styles.tag, className)}>{children}</span>
}

type SectionHeaderProps = {
  id: string
  eyebrow: string
  title: ReactNode
  lede?: ReactNode
  className?: string
}

/** Eyebrow + h2 on the left, lede on the right; stacks below 1024px. */
export function SectionHeader({ id, eyebrow, title, lede, className }: SectionHeaderProps) {
  return (
    <header className={cx(styles.header, className)}>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={id} className={styles.title}>
          {title}
        </h2>
      </div>
      {lede && <p className={styles.lede}>{lede}</p>}
    </header>
  )
}

/** Renders an array of lines with <br/> between them. */
export function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={line}>
          {line}
          {/* the space keeps words apart in the accessible name; <br> handles the visual break */}
          {i < lines.length - 1 && (
            <>
              {' '}
              <br />
            </>
          )}
        </span>
      ))}
    </>
  )
}
