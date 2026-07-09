import type { ComponentPropsWithRef, ReactNode } from 'react'
import styles from './Indicator.module.css'
import type { BadgeColor } from '../Badge/Badge'

export type IndicatorPlacement = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'

// `content` is a native global HTML attribute (string); we replace it with ReactNode.
export interface IndicatorProps extends Omit<ComponentPropsWithRef<'span'>, 'content'> {
  /** Element the indicator is anchored to. */
  children: ReactNode
  /** Count/label shown in the floating marker. Ignored when `isDot`. */
  content?: ReactNode
  /** Render a small dot with no content. */
  isDot?: boolean
  /** Cap numeric content; values above render as `{max}+`. */
  max?: number
  /** Semantic hue. Defaults to danger (the typical notification red). */
  color?: BadgeColor
  /** Corner the marker anchors to. */
  placement?: IndicatorPlacement
  /** Render the marker even when `content` is 0. */
  showZero?: boolean
}

const colorClass = {
  primary: styles.colorPrimary,
  neutral: styles.colorNeutral,
  success: styles.colorSuccess,
  warning: styles.colorWarning,
  danger: styles.colorDanger,
  info: styles.colorInfo,
} satisfies Record<BadgeColor, string | undefined>

const placementClass = {
  'top-right': styles.topRight,
  'top-left': styles.topLeft,
  'bottom-right': styles.bottomRight,
  'bottom-left': styles.bottomLeft,
} satisfies Record<IndicatorPlacement, string | undefined>

export function Indicator({
  children,
  content,
  isDot = false,
  max = 99,
  color = 'danger',
  placement = 'top-right',
  showZero = false,
  className,
  ref,
  ...props
}: IndicatorProps) {
  // Hide a count marker when there's nothing to show (0 / empty), unless asked to.
  const isEmpty = content === 0 || content === null || content === undefined || content === ''
  const showMarker = isDot || !isEmpty || showZero

  const display =
    typeof content === 'number' && content > max ? `${max}+` : content

  const markerClasses = [
    styles.marker,
    isDot ? styles.dot : undefined,
    colorClass[color],
    placementClass[placement],
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span ref={ref} className={[styles.root, className].filter(Boolean).join(' ')} {...props}>
      {children}
      {showMarker && <span className={markerClasses}>{!isDot && display}</span>}
    </span>
  )
}
