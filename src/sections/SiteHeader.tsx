import { useEffect, useRef, useState } from 'react'
import { Button } from '../components/Button'
import { Logo } from '../components/Logo'
import { links, nav } from '../content/site'
import styles from './SiteHeader.module.css'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Esc closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  // Collapse the menu if the viewport grows into the desktop layout.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={styles.header} data-open={open || undefined}>
      <div className={`container ${styles.bar}`}>
        <a href="#top" className={styles.home}>
          <Logo size="var(--logo-size)" />
        </a>

        <nav aria-label="Primary" className={styles.nav}>
          <ul>
            {nav.map((item) => (
              <li key={item.label}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Button href={links.github} variant="ghost-dark" size="sm">
            GitHub
          </Button>
          <Button href={links.apply} variant="primary" size="sm">
            Join the Guild
          </Button>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
          <span className={styles.bars} aria-hidden="true" />
        </button>
      </div>

      <div id="mobile-menu" className={styles.panel} hidden={!open}>
        <nav aria-label="Mobile" className="container">
          <ul className={styles.panelLinks}>
            {nav.map((item) => (
              <li key={item.label}>
                <a href={item.href} onClick={close}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className={styles.panelActions}>
            <Button href={links.apply} variant="primary" block onClick={close}>
              Join the Guild
            </Button>
            <Button href={links.github} variant="ghost-dark" block onClick={close}>
              GitHub
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}
