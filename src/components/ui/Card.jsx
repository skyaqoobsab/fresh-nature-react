const TONE_CLASSES = {
  default: 'bg-surface-container-lowest',
  low: 'bg-surface-container-low',
  sage: 'bg-secondary-container/40',
}

const PADDING_CLASSES = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
}

/**
 * Elevated tonal card surface following Fresh Nature elevation and corner rules.
 */
export function Card({
  children,
  tone = 'default',
  padding = 'md',
  hoverable = false,
  className = '',
  as: Component = 'div',
  ...props
}) {
  const classes = [
    'rounded-2xl shadow-ambient transition-all duration-300',
    TONE_CLASSES[tone] ?? TONE_CLASSES.default,
    PADDING_CLASSES[padding] ?? PADDING_CLASSES.md,
    hoverable ? 'hover:shadow-ambient-hover hover:-translate-y-0.5' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  )
}
