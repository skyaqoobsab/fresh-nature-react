/**
 * Responsive page width container constrained to DESIGN.md grid limits.
 */
export function Container({
  children,
  wide = false,
  className = '',
  as: Component = 'div',
}) {
  const maxWidth = wide ? 'max-w-[1440px]' : 'max-w-7xl'
  return (
    <Component className={`${maxWidth} w-full mx-auto px-4 sm:px-margin ${className}`.trim()}>
      {children}
    </Component>
  )
}

/**
 * Standard section wrapper with optional eyebrow, title, subtitle, and action link.
 */
export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  action,
  children,
  className = '',
}) {
  return (
    <section id={id} className={`w-full flex flex-col gap-6 ${className}`.trim()}>
      {(title || eyebrow || action) && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="flex flex-col gap-1">
            {eyebrow && (
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
                {eyebrow}
              </span>
            )}
            {title && (
              <h2 className="font-headline-md text-headline-sm sm:text-headline-md text-primary">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {subtitle}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </section>
  )
}
