import { Link } from 'react-router-dom'
import { Icon } from '../ui'

const QUICK_LINKS = [
  { label: 'About Our Farms', to: '/about' },
  { label: 'Certifications & Purity', to: '/about' },
  { label: 'Seasonal Harvest Calendar', to: '/categories' },
  { label: 'Organic Standards', to: '/about' },
  { label: 'Meet Our Farmers', to: '/about' },
]

const CUSTOMER_CARE_LINKS = [
  { label: 'Track Order', to: '/track-order' },
  { label: 'Shipping & Delivery Info', to: '/about' },
  { label: 'Return & Refund Policy', to: '/about' },
  { label: 'Privacy Policy', to: '/about' },
  { label: 'Terms of Service', to: '/about' },
]

const PAYMENT_METHODS = ['UPI', 'VISA', 'MASTERCARD', 'NETBANKING']

/**
 * Deep Forest Green 4-column footer matching the Fresh Nature Google Stitch design.
 */
export function Footer() {
  return (
    <footer className="w-full bg-primary text-surface-bright pt-space-xl pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-margin">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter mb-space-xl">
          {/* Column 1: Brand & Certifications */}
          <div className="flex flex-col gap-space-md">
            <div className="flex items-center gap-space-sm">
              <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center shrink-0">
                <Icon name="eco" className="text-primary text-[24px]" />
              </div>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm text-surface-bright tracking-tight leading-none">
                  Fresh Nature
                </span>
                <span className="font-label-sm text-label-sm text-secondary-fixed tracking-wide">
                  Eat Fresh. Live Healthy.
                </span>
              </div>
            </div>

            <p className="font-body-sm text-body-sm text-surface-dim">
              Dedicated to sustainably sourced, pure, organic produce delivered farm-to-table.
              Enriching everyday wellness naturally.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <span className="font-label-sm text-label-sm bg-primary-container text-on-primary-container px-2.5 py-1 rounded-full">
                FSSAI Certified
              </span>
              <span className="font-label-sm text-label-sm bg-primary-container text-on-primary-container px-2.5 py-1 rounded-full">
                USDA Organic
              </span>
              <span className="font-label-sm text-label-sm bg-primary-container text-on-primary-container px-2.5 py-1 rounded-full">
                India Organic
              </span>
            </div>

            <div className="pt-2">
              <span className="font-label-sm text-label-sm text-secondary-fixed uppercase tracking-wider block mb-1">
                Concierge Support
              </span>
              <a
                href="tel:+919876543210"
                className="font-title-md text-title-md text-surface-bright hover:text-secondary-fixed transition-colors flex items-center gap-2"
              >
                <Icon name="support_agent" className="text-[20px]" />
                <span>+91 98765 43210</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col gap-space-md">
            <h3 className="font-title-md text-title-md text-surface-bright">Quick Links</h3>
            <ul className="flex flex-col gap-space-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label} className="font-body-sm text-body-sm">
                  <Link
                    to={link.to}
                    className="text-surface-dim hover:text-surface-bright transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Customer Care */}
          <div className="flex flex-col gap-space-md">
            <h3 className="font-title-md text-title-md text-surface-bright">Customer Care</h3>
            <ul className="flex flex-col gap-space-sm">
              {CUSTOMER_CARE_LINKS.map((link) => (
                <li key={link.label} className="font-body-sm text-body-sm">
                  <Link
                    to={link.to}
                    className="text-surface-dim hover:text-surface-bright transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Download & Trust */}
          <div className="flex flex-col gap-space-md">
            <h3 className="font-title-md text-title-md text-surface-bright">Download &amp; Trust</h3>
            <p className="font-body-sm text-body-sm text-surface-dim">
              Get 10% off your first mobile app order with code FRESHAPP.
            </p>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-space-sm bg-primary-container px-space-md py-2.5 rounded-xl cursor-pointer hover:bg-primary-container/80 transition-colors">
                <Icon name="phone_iphone" className="text-[28px] text-surface-bright" />
                <div className="flex flex-col">
                  <span className="font-label-sm text-[10px] text-surface-dim uppercase">
                    Download on
                  </span>
                  <span className="font-label-md text-label-md text-surface-bright font-medium leading-none">
                    App Store &amp; Play Store
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <span className="font-label-sm text-label-sm text-secondary-fixed block mb-2">
                100% Secure Checkout
              </span>
              <div className="flex flex-wrap items-center gap-2 text-surface-dim">
                {PAYMENT_METHODS.map((method) => (
                  <span
                    key={method}
                    className="bg-surface-container-lowest text-on-surface font-label-sm text-label-sm px-2 py-1 rounded font-bold"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-space-lg flex flex-col sm:flex-row items-center justify-between gap-4 font-body-sm text-body-sm text-surface-dim bg-primary-container/40 p-space-md rounded-2xl">
          <p>© 2025 Fresh Nature Organic Foods Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-space-md">
            <Link to="/about" className="hover:text-surface-bright transition-colors">
              Privacy
            </Link>
            <Link to="/about" className="hover:text-surface-bright transition-colors">
              Terms
            </Link>
            <Link to="/categories" className="hover:text-surface-bright transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
