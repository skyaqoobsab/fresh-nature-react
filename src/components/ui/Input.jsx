import { Icon } from './Icon'

/**
 * Form input styled with Fresh Nature Card White fill and Forest Green focus ring.
 */
export function Input({
  label,
  id,
  leftIcon,
  rightSlot,
  error,
  className = '',
  containerClassName = '',
  ...props
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${containerClassName}`.trim()}>
      {label && (
        <label
          htmlFor={id}
          className="font-label-md text-label-md text-on-surface font-medium"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <Icon
            name={leftIcon}
            className="absolute left-3.5 text-outline text-[20px] pointer-events-none"
          />
        )}
        <input
          id={id}
          className={[
            'w-full h-11 bg-surface-container-lowest text-on-surface placeholder:text-outline font-body-sm text-body-sm rounded-xl border transition-all focus:outline-none focus:ring-2',
            error
              ? 'border-error focus:ring-error/30'
              : 'border-on-surface/15 focus:border-primary-container focus:ring-primary-container/25',
            leftIcon ? 'pl-10' : 'pl-4',
            rightSlot ? 'pr-11' : 'pr-4',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...props}
        />
        {rightSlot && <div className="absolute right-3 flex items-center">{rightSlot}</div>}
      </div>
      {error && (
        <span className="font-label-sm text-label-sm text-error">{error}</span>
      )}
    </div>
  )
}
