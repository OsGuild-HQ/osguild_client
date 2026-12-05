import { Button } from '../components/Button'
import { GridLines } from '../components/GridLines'
import { PixelO } from '../components/PixelO'
import { Lines } from '../components/Text'
import { closing, links } from '../content/site'
import styles from './ClosingCta.module.css'

const AVATARS = ['--ink', '--forest', '--guild-green', '--light', '--deep-forest', '--guild-green', '--forest', '--ink']

export function ClosingCta() {
  return (
    <section className={styles.closing} aria-labelledby="closing-title">
      <GridLines tone="light" opacity={0.06} />
      <PixelO className={styles.oSquare} fill="var(--guild-green)" inner="var(--ink)" />
      <PixelO className={styles.oDot} variant="dot" fill="var(--guild-green)" inner="var(--text)" />

      <div className={`container ${styles.inner}`}>
        <h2 id="closing-title" className={styles.title}>
          <Lines lines={closing.title} />
        </h2>
        <div className={styles.people}>
          <span className={styles.avatars} aria-hidden="true">
            {AVATARS.map((token, i) => (
              <span key={i} style={{ background: `var(${token})` }} />
            ))}
          </span>
          <p>{closing.body}</p>
        </div>
        <div className={styles.ctas}>
          <Button href={links.apply} variant="primary" arrow>
            Become a Spartan
          </Button>
          <Button href="#tools" variant="ghost-light">
            Try Architect v2
          </Button>
        </div>
      </div>
    </section>
  )
}
