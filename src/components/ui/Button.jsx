import { Link } from 'react-router-dom'
import { Icon } from './Icon'

const VARIANT_CLASSES = {
  primary:
    'bg-primary text-on-primary hover:bg-primary-container shadow-sm hover:shadow-md',
  'primary-container':
    'bg-primary-container text-on-primary hover:bg-primary shadow-md hover:shadow-lg',
  secondary:
    'bg-secondary-container/70 text-on-secondary-container hover:bg-secondary-container',
  outline:
    'border-[1.5px] border-primary-container text-primary-container bg-transparent hover:bg-secondary-container/40',
  ghost:
    'text-primary bg-transparent hover:bg-secondary-container/50',
  tertiary:
    'bg-on-tertiary-container text-on-tertiary hover:bg-tertiary-container shadow-sm',
}

const SIZE_CLASSES = {
  sm: 'h-9 px-3.5 text-label-md font-label-md rounded-lg gap-1.5',
  md: 'h-11 px-5 text-label-lg font-label-lg rounded-xl gap-2',
  lg: 'h-12 px-6 py-3 text-label-lg font-label-lg rounded-xl gap-2',
  icon: 'w-11 h-11 rounded-full justify-center p-0',
}

/**
 * Reusable Fresh Nature button supporting router links, anchor links, and actions.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leftIcon,
  rightIcon,
  to,
  href,
  type = 'button',
  className = '',
  disabled = false,
  ...props
}) {
  const classes = [
    'inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap',
    VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] ?? SIZE_CLASSES.md,
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {leftIcon && <Icon name={leftIcon} className="text-[20px]" />}
      {children}
      {rightIcon && <Icon name={rightIcon} className="text-[20px]" />}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...props}>
      {content}
    </button>
  )
}
