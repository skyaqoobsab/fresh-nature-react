import { Link, useLocation } from 'react-router-dom'
import { Container, Icon } from '../components/ui'

export function RoutePlaceholderPage({ title = 'Page Not Found' }) {
  const location = useLocation()

  return (
    <Container className="py-16 text-center max-w-xl mx-auto">
      <div className="bg-surface-container-lowest rounded-3xl p-10 shadow-sm border border-surface-container/60 space-y-5">
        <div className="w-20 h-20 rounded-full bg-secondary-container text-on-secondary-fixed flex items-center justify-center mx-auto shadow-md">
          <Icon name="psychology_alt" size={40} />
        </div>
        <div className="space-y-2">
          <span className="font-label-sm font-bold text-secondary uppercase tracking-wider">
            Fresh Nature Navigation
          </span>
          <h1 className="font-headline-lg text-headline-lg font-bold text-primary">
            {title}
          </h1>
          <p className="font-body-md text-on-surface-variant">
            We couldn't find the harvest path at{' '}
            <code className="bg-surface-container-low px-2 py-0.5 rounded font-mono text-sm text-primary">
              {location.pathname}
            </code>
            . It may have moved or sprouted under another name.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto bg-primary hover:bg-primary-container text-on-primary px-6 py-3 rounded-xl font-label-md font-semibold transition-all inline-flex items-center justify-center gap-2"
          >
            <Icon name="home" size={18} className="text-secondary-fixed" />
            <span>Return to Home</span>
          </Link>
          <Link
            to="/categories"
            className="w-full sm:w-auto bg-surface-container-high hover:bg-surface-dim text-on-surface px-6 py-3 rounded-xl font-label-md font-semibold transition-all inline-flex items-center justify-center gap-2"
          >
            <Icon name="grid_view" size={18} />
            <span>Browse Categories</span>
          </Link>
        </div>
      </div>
    </Container>
  )
}
