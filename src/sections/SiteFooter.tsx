import { useState, type FormEvent } from 'react'
import { GridLines } from '../components/GridLines'
import { Logo } from '../components/Logo'
import { footer, links } from '../content/site'
import styles from './SiteFooter.module.css'

export function SiteFooter() {
  const [message, setMessage] = useState('')

  // No newsletter provider yet: acknowledge without pretending the address was stored.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setMessage('Thanks! The newsletter isn’t live yet — check back soon.')
  }

  return (
    <footer className={styles.footer}>
      <GridLines tone="dark" opacity={0.05} />
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo size={40} />
            <p>{footer.blurb}</p>
          </div>

          {footer.columns.map((col) => (
            <div key={col.title} className={styles.col}>
              <h2 className={styles.colTitle}>{col.title}</h2>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <form id="newsletter" className={styles.newsletter} onSubmit={onSubmit}>
            <h2 className={styles.colTitle}>{footer.newsletter.title}</h2>
            <p className={styles.newsletterBody}>{footer.newsletter.body}</p>
            <div className={styles.field}>
              <label htmlFor="newsletter-email" className="visually-hidden">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
              />
              <button type="submit" aria-label="Subscribe">
                <span aria-hidden="true">→</span>
              </button>
            </div>
            <p className={styles.formMessage} role="status">
              {message}
            </p>
          </form>
        </div>

        <div className={styles.bottom}>
          <span>{footer.copyright}</span>
          <a href={links.github}>{footer.source}</a>
        </div>
      </div>
    </footer>
  )
}
