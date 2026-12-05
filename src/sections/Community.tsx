import { GridLines } from '../components/GridLines'
import { Eyebrow, Lines } from '../components/Text'
import { community, contributionColumns } from '../content/site'
import styles from './Community.module.css'

const LEVELS = [0, 1, 2, 3, 4]

export function Community() {
  const { member } = community
  return (
    <section id="community" className={styles.community} aria-labelledby="community-title">
      <GridLines tone="dark" opacity={0.05} />
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <Eyebrow>{community.eyebrow}</Eyebrow>
          <h2 id="community-title" className={styles.title}>
            <Lines lines={community.title} />
          </h2>
          <p className={styles.body}>{community.body}</p>
        </div>

        <div className={styles.viz}>
          <div
            className={styles.graph}
            role="img"
            aria-label="Illustrative contribution graph showing a year of guild activity"
          >
            {contributionColumns.flatMap((col, x) =>
              [...col].map((level, y) => (
                <span key={`${x}-${y}`} className={styles.cell} data-level={level} />
              )),
            )}
          </div>

          <div className={styles.months} aria-hidden="true">
            {community.months.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>

          <div className={styles.below}>
            <div>
              <div className={styles.legend} aria-hidden="true">
                <span>Less</span>
                {LEVELS.map((l) => (
                  <span key={l} className={styles.cell} data-level={l} />
                ))}
                <span>More</span>
              </div>
              <p className={styles.note}>Illustrative data</p>
            </div>

            <div className={styles.member}>
              <span className={styles.avatar} aria-hidden="true">
                {member.initials}
              </span>
              <span className={styles.memberText}>
                <span className={styles.handle}>{member.handle}</span>
                <span className={styles.status}>{member.status}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
