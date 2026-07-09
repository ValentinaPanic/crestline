import type { ComponentPropsWithRef } from 'react'
import styles from './Badge.module.css'
import type { ButtonColor } from '../Button/Button'

export type BadgeVariant = 'solid' | 'subtle' | 'outline'
// Reuse Button's palette so the theme colours stay a single source of truth.
export type BadgeColor = ButtonColor
export type BadgeSize = 'sm' | 'md' | 'lg'

export interface BadgeProps extends ComponentPropsWithRef<'span'> {
  /** Fill style of the badge. */
  variant?: BadgeVariant
  /** Semantic hue, mapped to design tokens. */
  color?: BadgeColor
  /** Size of the badge. */
  size?: BadgeSize
}

const colorClass = {
  primary: styles.colorPrimary,
  neutral: styles.colorNeutral,
  success: styles.colorSuccess,
  warning: styles.colorWarning,
  danger: styles.colorDanger,
  info: styles.colorInfo,
} satisfies Record<BadgeColor, string | undefined>

export function Badge({
  variant = 'subtle',
  color = 'neutral',
  size = 'md',
  className,
  children,
  ref,
  ...props
}: BadgeProps) {
  const classes = [
    styles.badge,
    styles[variant],
    colorClass[color],
    styles[size],
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span ref={ref} className={classes} {...props}>
      {children}
    </span>
  )
}
