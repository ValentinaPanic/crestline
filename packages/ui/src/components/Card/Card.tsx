import type { ComponentPropsWithRef } from 'react'
import styles from './Card.module.css'

export type CardVariant = 'elevated' | 'outlined' | 'filled'

export interface CardProps extends ComponentPropsWithRef<'div'> {
  /** Surface style of the card. */
  variant?: CardVariant
  /** Add hover lift + focus ring for clickable cards. Defaults `tabIndex` to 0. */
  isInteractive?: boolean
}

const variantClass = {
  elevated: styles.elevated,
  outlined: styles.outlined,
  filled: styles.filled,
} satisfies Record<CardVariant, string | undefined>

export function Card({
  variant = 'elevated',
  isInteractive = false,
  className,
  children,
  tabIndex,
  ref,
  ...props
}: CardProps) {
  const classes = [
    styles.card,
    variantClass[variant],
    isInteractive && styles.interactive,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      ref={ref}
      className={classes}
      tabIndex={isInteractive ? (tabIndex ?? 0) : tabIndex}
      {...props}
    >
      {children}
    </div>
  )
}

export type CardHeaderProps = ComponentPropsWithRef<'div'>

function CardHeader({ className, children, ref, ...props }: CardHeaderProps) {
  const classes = [styles.header, className].filter(Boolean).join(' ')
  return (
    <div ref={ref} className={classes} {...props}>
      {children}
    </div>
  )
}

export type CardBodyProps = ComponentPropsWithRef<'div'>

function CardBody({ className, children, ref, ...props }: CardBodyProps) {
  const classes = [styles.body, className].filter(Boolean).join(' ')
  return (
    <div ref={ref} className={classes} {...props}>
      {children}
    </div>
  )
}

export type CardFooterProps = ComponentPropsWithRef<'div'>

function CardFooter({ className, children, ref, ...props }: CardFooterProps) {
  const classes = [styles.footer, className].filter(Boolean).join(' ')
  return (
    <div ref={ref} className={classes} {...props}>
      {children}
    </div>
  )
}

Card.Header = CardHeader
Card.Body = CardBody
Card.Footer = CardFooter
