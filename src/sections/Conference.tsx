import { Button } from '../components/Button'
import { GridLines } from '../components/GridLines'
import { Logo } from '../components/Logo'
import { PixelO } from '../components/PixelO'
import { Eyebrow } from '../components/Text'
import { conference, links } from '../content/site'
import styles from './Conference.module.css'

export function Conference() {
  return (
    <section id="conference" className={styles.conference} aria-labelledby="conference-title">
      <GridLines tone="dark" opacity={0.08} />
      <PixelO className={styles.oSquare} fill="var(--guild-green)" inner="var(--lime)" />
      <PixelO className={styles.oDot} variant="dot" fill="var(--light)" inner="var(--white)" />

      <div className="container">
        <Eyebrow>{conference.eyebrow}</Eyebrow>
        <h2 id="conference-title" className={styles.title}>
          <Logo size="var(--fs-display)" className={styles.logo} />{' '}
          <span className={styles.year}>{conference.title}</span>
        </h2>
        <p className={styles.body}>{conference.body}</p>
        <div className={styles.ctas}>
          <Button href="#newsletter" variant="inverse">
            Get notified
          </Button>
          <Button href={links.sponsor} variant="ghost-dark">
            Become a sponsor
          </Button>
        </div>
      </div>
    </section>
  )
}
