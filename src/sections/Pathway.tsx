import { Button } from '../components/Button'
import { Lines, SectionHeader } from '../components/Text'
import { links, pathway } from '../content/site'
import styles from './Pathway.module.css'

export function Pathway() {
  return (
    <section id="genesis" className={styles.pathway} aria-labelledby="pathway-title">
      <div className="container">
        <SectionHeader
          id="pathway-title"
          eyebrow={pathway.eyebrow}
          title={<Lines lines={pathway.title} />}
          lede={pathway.lede}
        />

        <div className={styles.track}>
          {/* Desktop: main branch (grey) with the Spartan's branch (green) splitting off and
              merging back. Lines stretch with the layout; nodes are drawn by each week. */}
          <svg
            className={styles.branch}
            viewBox="0 0 1200 110"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 20H1200" className={styles.main} />
            <path d="M10 20C35 20 30 80 55 80H1110C1140 80 1140 20 1170 20" className={styles.feature} />
          </svg>
          <span className={styles.merge} aria-hidden="true" />
          <span className={styles.branchLabel} aria-hidden="true">
            {pathway.branch}
          </span>
          <span className={styles.mergedLabel} aria-hidden="true">
            {pathway.merged}
          </span>

          <ol className={styles.weeks}>
            {pathway.weeks.map((week, i) => (
              <li key={week.title} className={styles.week}>
                <span className={styles.weekNo}>Week {String(i + 1).padStart(2, '0')}</span>
                <h3 className={styles.weekTitle}>{week.title}</h3>
                <p className={styles.weekBody}>{week.body}</p>
              </li>
            ))}
          </ol>

          {/* Mobile: the vertical branch curves out to the merge dot. */}
          <div className={styles.mergeMobile} aria-hidden="true">
            <svg viewBox="0 0 48 44" width="48" height="44">
              <path d="M1.5 0V8C1.5 30 41.5 22 41.5 38" />
            </svg>
            <span className={styles.mergeMobileDot} />
            <span className={styles.mergeMobileLabel}>{pathway.merged}</span>
          </div>
        </div>

        <div className={styles.cta}>
          <Button href={links.apply} variant="primary" arrow>
            Apply to Genesis
          </Button>
          <span className={styles.next}>{pathway.next}</span>
        </div>
      </div>
    </section>
  )
}
