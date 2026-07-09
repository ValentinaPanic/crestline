import type { ComponentPropsWithRef } from 'react'
import styles from './Spinner.module.css'

export type SpinnerVariant = 'ring' | 'dots'
export type SpinnerSize = 'sm' | 'md' | 'lg'

export interface SpinnerProps extends ComponentPropsWithRef<'span'> {
  /** Visual style of the spinner. */
  variant?: SpinnerVariant
  /** Size of the spinner. */
  size?: SpinnerSize
  /** Accessible label announced to assistive tech. */
  label?: string
}

export function Spinner({
  variant = 'ring',
  size = 'md',
  label = 'Loading',
  className,
  ref,
  ...props
}: SpinnerProps) {
  const classes = [styles.root, styles[size], className].filter(Boolean).join(' ')

  return (
    <span ref={ref} className={classes} role="status" {...props}>
      {variant === 'dots' ? (
        <span className={styles.dots} aria-hidden="true">
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </span>
      ) : (
        <span className={styles.ring} aria-hidden="true" />
      )}
      <span className={styles.srOnly}>{label}</span>
    </span>
  )
}
