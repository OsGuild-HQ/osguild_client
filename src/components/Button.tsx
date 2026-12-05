import type { AnchorHTMLAttributes, ReactNode } from 'react'
import styles from './Button.module.css'

export type ButtonVariant = 'accent' | 'primary' | 'inverse' | 'ghost-dark' | 'ghost-light'

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
  variant?: ButtonVariant
  size?: 'sm' | 'md'
  block?: boolean
  arrow?: boolean
  children: ReactNode
}

export function Button({
  href,
  variant = 'primary',
  size = 'md',
  block = false,
  arrow = false,
  className,
  children,
  ...rest
}: ButtonProps) {
  const external = /^https?:\/\//.test(href)
  const classes = [styles.btn, styles[variant], styles[size], block && styles.block, className]
    .filter(Boolean)
    .join(' ')

  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
      {arrow && (
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      )}
    </a>
  )
}
