import { Button } from '../components/Button'
import { GridLines } from '../components/GridLines'
import { PixelO } from '../components/PixelO'
import { Eyebrow, SectionHeader, Tag } from '../components/Text'
import { links, programs } from '../content/site'
import styles from './Programs.module.css'

// Small contribution-grid motif for "The Guild" card (colour per cell, column-major).
const GUILD_MOTIF = [
  ['--graph-empty-light', '--light', '--light', '--tint'],
  ['--graph-empty-light', '--light', '--guild-green', '--tint'],
  ['--tint', '--graph-empty-light', '--graph-empty-light', '--tint'],
  ['--tint', '--graph-empty-light', '--light', '--graph-empty-light'],
]

function GuildMotif({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" className={className} aria-hidden="true">
      {GUILD_MOTIF.flatMap((col, x) =>
        col.map((token, y) => (
          <circle
            key={`${x}-${y}`}
            cx={12 + x * 24}
            cy={12 + y * 24}
            r={9}
            style={{ fill: `var(${token})` }}
          />
        )),
      )}
    </svg>
  )
}

export function Programs() {
  const { genesis, cards } = programs
  return (
    <section id="programs" className={styles.programs} aria-labelledby="programs-title">
      <div className="container">
        <SectionHeader
          id="programs-title"
          eyebrow={programs.eyebrow}
          title={programs.title}
          lede={programs.lede}
        />

        <div className={styles.grid}>
          <article className={styles.genesis} aria-labelledby="genesis-card-title">
            <GridLines tone="dark" opacity={0.08} cell={66} className={styles.genesisGrid} />
            <PixelO className={styles.genesisO} fill="var(--light)" inner="var(--ink)" />
            <Eyebrow>
              {genesis.eyebrow}
              <span className={styles.cohort}> · {genesis.cohort}</span>
            </Eyebrow>
            <h3 id="genesis-card-title" className={styles.genesisTitle}>
              {genesis.title}
            </h3>
            <p className={styles.genesisBody}>{genesis.body}</p>
            <ul className={styles.tags}>
              {genesis.tags.map((tag) => (
                <li key={tag}>
                  <Tag>{tag}</Tag>
                </li>
              ))}
            </ul>
            <Button href={links.apply} variant="inverse" arrow className={styles.genesisCta}>
              Apply to Genesis
            </Button>
          </article>

          <div className={styles.side}>
            {cards.map((card) => (
              <article key={card.id} className={styles.card}>
                <div className={styles.art}>
                  <GridLines tone="light" opacity={0.07} cell={30} className={styles.artGrid} />
                  {card.id === 'conf' ? (
                    <PixelO
                      className={styles.motif}
                      variant="dot"
                      fill="var(--guild-green)"
                      inner="var(--text)"
                    />
                  ) : (
                    <GuildMotif className={styles.motif} />
                  )}
                </div>
                <div className={styles.cardBody}>
                  <Eyebrow>{card.eyebrow}</Eyebrow>
                  <h3 className={styles.cardTitle}>{card.title}</h3>
                  <p className={styles.cardText}>{card.body}</p>
                  <a href={card.href} className={styles.more}>
                    Learn more<span className="visually-hidden"> about {card.title}</span>{' '}
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
