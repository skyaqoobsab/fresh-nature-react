import { Icon } from './Icon'

const BADGE_VARIANTS = {
  organic: 'bg-secondary-container text-on-secondary-container',
  promo: 'bg-on-tertiary-container text-surface-container-lowest',
  primary: 'bg-primary text-on-primary',
  'primary-container': 'bg-primary-container text-on-primary-container',
  surface: 'bg-surface-container-lowest/90 text-secondary backdrop-blur-sm shadow-sm',
  error: 'bg-error-container text-on-error-container',
  outline: 'bg-surface-container-lowest border border-outline-variant text-on-surface-variant',
}

const BADGE_SIZES = {
  sm: 'px-2.5 py-0.5 text-[11px] font-label-sm gap-1',
  md: 'px-3 py-1 text-label-sm font-label-sm gap-1.5',
}

/**
 * Pill-shaped badge for organic tags, promotional callouts, and status indicators.
 */
export function Badge({
  children,
  variant = 'organic',
  size = 'md',
  icon,
  iconFilled = false,
  className = '',
}) {
  const classes = [
    'inline-flex items-center max-w-full rounded-full font-semibold tracking-wide',
    BADGE_VARIANTS[variant] ?? BADGE_VARIANTS.organic,
    BADGE_SIZES[size] ?? BADGE_SIZES.md,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <span className={classes}>
      {icon && <Icon name={icon} filled={iconFilled} className="text-[15px]" />}
      {children}
    </span>
  )
}
