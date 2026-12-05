import { ticker } from '../content/site'
import styles from './ActivityTicker.module.css'

export function ActivityTicker() {
  // The list is rendered twice so the marquee can loop seamlessly; the copy is hidden from AT.
  const items = [...ticker, ...ticker]
  return (
    <section className={styles.ticker} aria-label="Recent guild activity (illustrative)">
      <div className={styles.viewport}>
        <ul className={styles.track}>
          {items.map((item, i) => (
            <li
              key={i}
              className={styles.item}
              aria-hidden={i >= ticker.length || undefined}
            >
              <span className={`${styles.dot} ${styles[item.tone]}`} aria-hidden="true" />
              <span className={styles.source}>{item.source}</span>
              <span className={`${styles.status} ${styles[item.tone]}`}>{item.status}</span>
              <span className={styles.text}>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
      <span className={styles.label} aria-hidden="true">
        Activity — illustrative
      </span>
    </section>
  )
}
