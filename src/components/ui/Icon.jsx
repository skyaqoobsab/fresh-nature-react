/**
 * Material Symbols Outlined icon wrapper matching Stitch HTML prototypes.
 */
export function Icon({ name, filled = false, className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`material-symbols-outlined select-none leading-none ${filled ? 'icon-filled' : ''} ${className}`.trim()}
    >
      {name}
    </span>
  )
}
