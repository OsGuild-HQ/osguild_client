import { GridLines } from '../components/GridLines'
import { OMark } from '../components/Logo'
import { Terminal } from '../components/Terminal'
import { Eyebrow, SectionHeader, Tag } from '../components/Text'
import { tools } from '../content/site'
import styles from './Tools.module.css'

const WEEKS = [1, 2, 3, 4, 5, 6]

export function Tools() {
  const { architect, progressHub: hub } = tools
  return (
    <section id="tools" className={styles.tools} aria-labelledby="tools-title">
      <GridLines tone="dark" opacity={0.05} />
      <div className="container">
        <SectionHeader id="tools-title" eyebrow={tools.eyebrow} title={tools.title} lede={tools.lede} />

        <div className={styles.grid}>
          <article className={styles.card} aria-labelledby="architect-title">
            <div className={styles.meta}>
              <Eyebrow>{architect.eyebrow}</Eyebrow>
              <Tag className={styles.version}>{architect.version}</Tag>
            </div>
            <h3 id="architect-title" className={styles.title}>
              {architect.title}
            </h3>
            <p className={styles.body}>{architect.body}</p>
            <Terminal
              variant="inset"
              className={styles.demo}
              lines={architect.terminal}
              label="Example Architect v2 session: mapping a repository and explaining a file"
            />
            <p className={styles.footnote}>{architect.note}</p>
          </article>

          <article className={styles.card} aria-labelledby="hub-title">
            <div className={styles.meta}>
              <Eyebrow>{hub.eyebrow}</Eyebrow>
            </div>
            <h3 id="hub-title" className={styles.title}>
              {hub.title}
            </h3>
            <p className={styles.body}>{hub.body}</p>

            <div className={`${styles.demo} ${styles.message}`}>
              <span className={styles.avatar} aria-hidden="true">
                <OMark size={24} />
              </span>
              <div className={styles.messageBody}>
                <p className={styles.sender}>
                  {hub.title}
                  <Tag className={styles.bot}>bot</Tag>
                </p>
                <p className={styles.messageText}>
                  <span className={styles.handle}>{hub.handle}</span> {hub.message}
                </p>
              </div>
            </div>

            <div className={styles.progressRow}>
              <div
                className={styles.progress}
                role="img"
                aria-label={`Week ${hub.currentWeek} of ${WEEKS.length}`}
              >
                {WEEKS.map((w) => (
                  <span key={w} className={styles.week} aria-hidden="true">
                    <span
                      className={styles.square}
                      data-state={
                        w < hub.currentWeek ? 'done' : w === hub.currentWeek ? 'current' : 'todo'
                      }
                    />
                    <span className={styles.weekLabel}>W{w}</span>
                  </span>
                ))}
              </div>
              <p className={styles.footnote}>
                Spartan {hub.handle} · Week {hub.currentWeek} of {WEEKS.length}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
