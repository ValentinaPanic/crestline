import { useId, type ComponentPropsWithRef } from 'react'
import styles from './TextField.module.css'

export type TextFieldVariant = 'outline' | 'filled' | 'flushed'
export type TextFieldState = 'default' | 'error' | 'success'
export type TextFieldSize = 'sm' | 'md' | 'lg'

// `size` is a native <input> attribute (number); we replace it with our own union.
export interface TextFieldProps extends Omit<ComponentPropsWithRef<'input'>, 'size'> {
  /** Visible label rendered above the input. */
  label?: string
  /** Hint shown below the input. Rendered in the state color. */
  helperText?: string
  /** Container fill style. */
  variant?: TextFieldVariant
  /** Validation state, mapped to semantic design tokens. */
  state?: TextFieldState
  /** Size of the field. */
  size?: TextFieldSize
}

const variantClass = {
  outline: styles.outline,
  filled: styles.filled,
  flushed: styles.flushed,
} satisfies Record<TextFieldVariant, string | undefined>

const stateClass = {
  default: styles.stateDefault,
  error: styles.stateError,
  success: styles.stateSuccess,
} satisfies Record<TextFieldState, string | undefined>

const sizeClass = {
  sm: styles.sm,
  md: styles.md,
  lg: styles.lg,
} satisfies Record<TextFieldSize, string | undefined>

export function TextField({
  label,
  helperText,
  variant = 'outline',
  state = 'default',
  size = 'md',
  type = 'text',
  id,
  className,
  required,
  disabled,
  ref,
  ...props
}: TextFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const helperId = helperText ? `${inputId}-helper` : undefined

  const wrapperClasses = [
    styles.wrapper,
    variantClass[variant],
    stateClass[state],
    sizeClass[size],
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={[styles.field, className].filter(Boolean).join(' ')}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
          {required && (
            <span className={styles.required} aria-hidden="true">
              {' *'}
            </span>
          )}
        </label>
      )}
      <div className={wrapperClasses}>
        <input
          ref={ref}
          id={inputId}
          type={type}
          className={styles.input}
          required={required}
          disabled={disabled}
          aria-invalid={state === 'error' || undefined}
          aria-describedby={helperId}
          {...props}
        />
      </div>
      {helperText && (
        <p id={helperId} className={styles.helper}>
          {helperText}
        </p>
      )}
    </div>
  )
}
