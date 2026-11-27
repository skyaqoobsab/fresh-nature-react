import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../ui'

const PROMO_CODE = 'FRESH20'

/**
 * Section 4: Promotional welcome gift banner with interactive copy-to-clipboard voucher.
 */
export function PromoBanner() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE)
    } catch {
      // Fallback still shows copied state if clipboard API is unavailable
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="w-full rounded-2xl md:rounded-3xl bg-primary text-surface-bright p-6 sm:p-8 md:p-10 relative overflow-hidden shadow-lg">
      {/* Subtle leaf motif ambient overlay */}
      <div className="absolute -right-12 -top-12 opacity-10 text-surface-bright pointer-events-none select-none">
        <Icon name="yard" className="text-[240px]" />
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed font-bold bg-primary-container inline-block px-3 py-1 rounded-full self-start">
            WELCOME GIFT
          </span>
          <h2 className="font-headline-lg text-headline-md md:text-headline-lg text-surface-bright">
            Choose Health. Get 20% OFF on Your First Order.
          </h2>
          <p className="font-body-md text-body-md text-surface-dim">
            Applicable on all fresh farm produce &amp; superfoods. Zero minimum order value!
          </p>
        </div>

        {/* Voucher Code Box */}
        <div className="w-full sm:w-auto flex flex-col sm:flex-row items-center gap-3 bg-primary-container p-2.5 sm:p-3 rounded-2xl shadow-inner">
          <div className="flex items-center gap-2 px-3 py-1">
            <Icon name="confirmation_number" className="text-secondary-fixed text-[20px]" />
            <span className="font-title-md text-title-md font-bold tracking-widest text-surface-bright">
              {PROMO_CODE}
            </span>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleCopy}
              className="flex-1 sm:flex-initial bg-surface-container-lowest text-primary hover:bg-secondary-fixed font-label-md text-label-md font-semibold px-4 py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
            >
              <Icon name={copied ? 'check' : 'content_copy'} className="text-[18px]" />
              <span>{copied ? 'Copied!' : 'Copy Code'}</span>
            </button>
            <Link
              to="/offers"
              className="flex-1 sm:flex-initial bg-secondary text-on-secondary hover:bg-secondary-fixed hover:text-primary font-label-md text-label-md font-semibold px-4 py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-sm whitespace-nowrap"
            >
              <span>Shop Deals</span>
              <Icon name="arrow_forward" className="text-[16px]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
