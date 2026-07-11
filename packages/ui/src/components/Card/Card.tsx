import type { ComponentPropsWithRef, KeyboardEvent } from 'react'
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
  role,
  onKeyDown,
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

  // An interactive card is a button: expose the role, make it focusable, and
  // activate on Enter/Space so keyboard users get the same behaviour as click.
  // The target guard keeps a keypress inside a nested control from bubbling up
  // and firing the card. All three are overridable via props.
  const interactiveProps = isInteractive
    ? {
        role: role ?? 'button',
        tabIndex: tabIndex ?? 0,
        onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => {
          if (
            (event.key === 'Enter' || event.key === ' ') &&
            event.target === event.currentTarget
          ) {
            event.preventDefault()
            event.currentTarget.click()
          }
          onKeyDown?.(event)
        },
      }
    : { role, tabIndex, onKeyDown }

  return (
    <div ref={ref} className={classes} {...interactiveProps} {...props}>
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
