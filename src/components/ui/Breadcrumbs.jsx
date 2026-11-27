import { Link } from 'react-router-dom'
import { Icon } from './Icon'

export default function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant mb-space-sm flex-wrap">
      <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1">
        <Icon name="home" size={16} />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1
        return (
          <div key={idx} className="flex items-center gap-1.5">
            <Icon name="chevron_right" size={14} className="text-outline" />
            {isLast || !item.to ? (
              <span className="font-semibold text-primary">{item.label}</span>
            ) : (
              <Link to={item.to} className="hover:text-primary transition-colors">
                {item.label}
              </Link>
            )}
          </div>
        )
      })}
    </nav>
  )
}
