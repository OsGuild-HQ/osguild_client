import styles from './PixelO.module.css'

// The O built on a 4 × 4 grid: eight ring cells plus two inner cells on the
// diagonal, echoing the two counters of the logo symbol.
const RING: ReadonlyArray<readonly [number, number]> = [
  [1, 0], [2, 0],
  [0, 1], [3, 1],
  [0, 2], [3, 2],
  [1, 3], [2, 3],
]

type PixelOProps = {
  variant?: 'square' | 'dot'
  fill: string
  /** Colour of the two inner cells. */
  inner: string
  className?: string
}

/** Decorative pixel O. Size it with CSS (width); it is always square. */
export function PixelO({ variant = 'square', fill, inner, className }: PixelOProps) {
  return (
    <svg
      viewBox="0 0 4 4"
      className={[styles.pixelO, className].filter(Boolean).join(' ')}
      aria-hidden="true"
      focusable="false"
    >
      {variant === 'square' ? (
        <>
          {RING.map(([x, y]) => (
            <rect key={`${x}${y}`} x={x} y={y} width={1} height={1} style={{ fill }} />
          ))}
          {/* Inner squares hug the diagonal: one bottom-right, one top-left aligned */}
          <rect x={1.2} y={1.2} width={0.8} height={0.8} style={{ fill: inner }} />
          <rect x={2} y={2} width={0.8} height={0.8} style={{ fill: inner }} />
        </>
      ) : (
        <>
          {RING.map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x + 0.5} cy={y + 0.5} r={0.35} style={{ fill }} />
          ))}
          <circle cx={1.5} cy={1.5} r={0.287} style={{ fill: inner }} />
          <circle cx={2.5} cy={2.5} r={0.287} style={{ fill: inner }} />
        </>
      )}
    </svg>
  )
}
