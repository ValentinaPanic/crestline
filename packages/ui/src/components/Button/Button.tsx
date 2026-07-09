import type { ComponentPropsWithRef } from 'react'
import styles from './Button.module.css'

export type ButtonVariant = 'solid' | 'outline' | 'ghost'
export type ButtonColor = 'primary' | 'neutral' | 'success' | 'warning' | 'danger' | 'info'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ComponentPropsWithRef<'button'> {
  /** Fill style of the button. */
  variant?: ButtonVariant
  /** Semantic hue, mapped to design tokens. */
  color?: ButtonColor
  /** Size of the button. */
  size?: ButtonSize
  /** Show a spinner and disable interaction. */
  isLoading?: boolean
  /** Use a fully rounded (pill) shape. */
  isRounded?: boolean
}

const colorClass = {
  primary: styles.colorPrimary,
  neutral: styles.colorNeutral,
  success: styles.colorSuccess,
  warning: styles.colorWarning,
  danger: styles.colorDanger,
  info: styles.colorInfo,
} satisfies Record<ButtonColor, string | undefined>

export function Button({
  variant = 'solid',
  color = 'primary',
  size = 'md',
  isLoading = false,
  isRounded = false,
  type = 'button',
  className,
  disabled,
  children,
  ref,
  ...props
}: ButtonProps) {
  const classes = [
    styles.button,
    styles[variant],
    colorClass[color],
    styles[size],
    isRounded && styles.rounded,
    isLoading && styles.loading,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      {...props}
    >
      {isLoading && <span className={styles.spinner} aria-hidden="true" />}
      {children}
    </button>
  )
}
