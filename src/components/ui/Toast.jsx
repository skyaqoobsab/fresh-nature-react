import { useStore } from '../../context/StoreContext'
import { Icon } from './Icon'

export default function Toast() {
  const { toasts } = useStore()

  if (!toasts || toasts.length === 0) return null

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success'
        const isError = toast.type === 'error'

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg border transition-all animate-fade-in ${
              isSuccess
                ? 'bg-primary text-on-primary border-primary-container'
                : isError
                  ? 'bg-error text-on-error border-error'
                  : 'bg-surface-container-high text-on-surface border-outline-variant'
            }`}
          >
            <Icon
              name={isSuccess ? 'check_circle' : isError ? 'error' : 'info'}
              className={isSuccess ? 'text-secondary-fixed' : ''}
              size={20}
            />
            <span className="text-body-sm font-medium">{toast.message}</span>
          </div>
        )
      })}
    </div>
  )
}
