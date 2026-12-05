import { Button } from '../components/Button'
import { GridLines } from '../components/GridLines'
import { PixelO } from '../components/PixelO'
import { Terminal } from '../components/Terminal'
import { Lines } from '../components/Text'
import { hero, links } from '../content/site'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <GridLines tone="dark" opacity={0.07} />
      <PixelO className={styles.oSquare} fill="var(--light)" inner="var(--ink)" />
      <PixelO className={styles.oDot} variant="dot" fill="var(--light)" inner="var(--white)" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.status}>
            <span className={styles.pulse} aria-hidden="true" />
            <span className={styles.statusLong}>{hero.status}</span>
            <span className={styles.statusShort}>{hero.statusShort}</span>
          </p>
          <h1 id="hero-title" className={styles.title}>
            <Lines lines={hero.title} />
          </h1>
          <p className={styles.lede}>{hero.lede}</p>
          <div className={styles.ctas}>
            <Button href={links.apply} variant="accent" arrow>
              Apply to Genesis
            </Button>
            <Button href={links.github} variant="ghost-dark">
              Explore projects
            </Button>
          </div>
        </div>

        <Terminal
          className={styles.terminal}
          title={hero.terminalTitle}
          lines={hero.terminal}
          label="Example terminal session: mapping a codebase with Architect v2 and opening a first pull request"
        />
      </div>
    </section>
  )
}
