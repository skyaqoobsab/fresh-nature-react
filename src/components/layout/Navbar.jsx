import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Icon } from '../ui'
import { useAuth } from '../../context/AuthContext'

const CATEGORY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop All', to: '/categories' },
  { label: 'Fresh Fruits', to: '/category/fresh-fruits' },
  { label: 'Vegetables', to: '/category/vegetables' },
  { label: 'Dry Fruits & Nuts', to: '/category/dry-fruits-nuts' },
  { label: 'Healthy Snacks', to: '/category/healthy-snacks' },
  { label: 'Seeds & Superfoods', to: '/category/seeds-superfoods' },
  { label: 'Natural Drinks', to: '/category/natural-drinks' },
  {
    label: 'Offers & Combos',
    to: '/offers',
    icon: 'local_fire_department',
    iconClass: 'text-tertiary-container',
  },
]

const MOBILE_BOTTOM_LINKS = [
  { label: 'Home', to: '/', icon: 'home', end: true },
  { label: 'Categories', to: '/categories', icon: 'category' },
  { label: 'Wishlist', to: '/wishlist', icon: 'favorite' },
  { label: 'Cart', to: '/cart', icon: 'shopping_basket', showBadge: true },
  { label: 'Profile', to: '/account', icon: 'person' },
]

/**
 * Sticky responsive header, category navigation bar, mobile drawer, and mobile bottom bar
 * matching the Fresh Nature Google Stitch prototypes.
 */
export function Navbar({
  wishlistCount = 0,
  cartCount = 0,
  cartTotal = 0,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const desktopSearchRef = useRef(null)
  const navigate = useNavigate()
  const { currentUser, userProfile, logout } = useAuth()

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        event.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        event.preventDefault()
        desktopSearchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    const trimmed = searchQuery.trim()
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search')
    setMobileSearchOpen(false)
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/95 backdrop-blur-md shadow-header pt-safe">
        {/* Announcement Strip */}
        <div className="bg-primary text-on-primary py-1.5 px-4 sm:px-margin">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 font-label-sm text-label-sm">
            <div className="flex items-center gap-2 mx-auto sm:mx-0 min-w-0 flex-1">
              <Icon
                name="local_shipping"
                className="text-[16px] text-secondary-fixed shrink-0"
              />
              <span className="truncate">
                Free delivery on orders above ₹499 | Express 3-Hour Delivery across metro cities
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-space-md shrink-0 whitespace-nowrap">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-1 hover:text-secondary-fixed transition-colors"
              >
                <Icon name="call" className="text-[16px]" />
                <span>+91 98765 43210</span>
              </a>
              <span className="opacity-40">|</span>
              <span>Certified 100% Organic</span>
            </div>
          </div>
        </div>

        {/* Main Header Bar */}
        <div className="h-20 max-w-7xl mx-auto px-4 sm:px-margin flex items-center justify-between gap-2 sm:gap-space-md">
          <div className="flex items-center gap-1 sm:gap-space-sm lg:hidden shrink-0">
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="p-2 rounded-lg text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer"
            >
              <Icon name={mobileMenuOpen ? 'close' : 'menu'} className="text-[24px]" />
            </button>
          </div>

          <Link to="/" className="flex items-center gap-2 sm:gap-space-sm min-w-0 shrink">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-secondary-container flex items-center justify-center shrink-0">
              <Icon name="eco" className="text-primary text-[22px] sm:text-[24px]" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-headline-sm text-[18px] sm:text-headline-sm text-primary tracking-tight leading-none truncate">
                Fresh Nature
              </span>
              <span className="font-label-sm text-[11px] sm:text-label-sm text-secondary tracking-wide truncate">
                Eat Fresh. Live Healthy.
              </span>
            </div>
          </Link>

          {/* Desktop Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden lg:flex flex-1 max-w-xl mx-space-lg items-center relative"
          >
            <div className="w-full flex items-center bg-surface-container-low rounded-xl px-space-md py-2.5 shadow-header focus-within:ring-2 focus-within:ring-primary-container transition-all">
              <Icon name="search" className="text-on-surface-variant mr-space-sm text-[20px]" />
              <span className="font-label-sm text-label-sm bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded-full mr-space-sm whitespace-nowrap">
                All Produce
              </span>
              <input
                ref={desktopSearchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search fresh fruits, organic vegetables, superfoods..."
                className="w-full bg-transparent text-on-surface placeholder:text-on-surface-variant text-body-sm font-body-sm focus:outline-none"
              />
              <kbd className="font-label-sm text-label-sm bg-surface-container text-on-surface-variant px-1.5 py-0.5 rounded ml-space-sm">
                /
              </kbd>
            </div>
          </form>

          {/* Utility Actions */}
          <div className="flex items-center gap-space-sm sm:gap-space-md">
            <button
              type="button"
              aria-label="Toggle search"
              onClick={() => setMobileSearchOpen((open) => !open)}
              className="lg:hidden p-2 rounded-lg text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer"
            >
              <Icon name={mobileSearchOpen ? 'close' : 'search'} className="text-[24px]" />
            </button>

            {currentUser ? (
              <div className="relative group hidden sm:block">
                <Link
                  to="/account"
                  className="flex items-center gap-space-sm p-1.5 rounded-xl hover:bg-surface-container-high transition-colors"
                >
                  {userProfile?.photoURL ? (
                    <img
                      src={userProfile.photoURL}
                      alt={userProfile.displayName}
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-primary/20"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold text-xs">
                      {userProfile?.displayName ? userProfile.displayName.charAt(0).toUpperCase() : <Icon name="person" className="text-[18px]" />}
                    </div>
                  )}
                  <div className="hidden md:flex flex-col text-left">
                    <span className="font-label-sm text-label-sm text-on-surface-variant truncate max-w-[100px]">
                      Hi, {(userProfile?.displayName || 'User').split(' ')[0]}
                    </span>
                    <span className="font-label-md text-label-md text-on-surface font-medium">
                      My Account
                    </span>
                  </div>
                </Link>

                {/* Dropdown Menu on hover */}
                <div className="absolute right-0 top-full pt-1 hidden group-hover:block z-50 min-w-[210px]">
                  <div className="bg-surface-container-lowest rounded-2xl p-2 shadow-lg border border-surface-container/80 space-y-1">
                    <div className="px-3 py-2 border-b border-surface-container/60">
                      <p className="font-label-md font-bold text-primary truncate">
                        {userProfile?.displayName}
                      </p>
                      <p className="font-label-sm text-[12px] text-on-surface-variant truncate">
                        {userProfile?.email}
                      </p>
                    </div>
                    <Link
                      to="/account"
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-on-surface hover:bg-surface-container-low transition-colors"
                    >
                      <Icon name="person" className="text-[18px]" />
                      My Account
                    </Link>
                    <Link
                      to="/track-order"
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-on-surface hover:bg-surface-container-low transition-colors"
                    >
                      <Icon name="local_shipping" className="text-[18px]" />
                      Track Orders
                    </Link>
                    <button
                      type="button"
                      onClick={() => logout()}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-error hover:bg-error/10 transition-colors cursor-pointer text-left"
                    >
                      <Icon name="logout" className="text-[18px]" />
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to="/login"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-primary font-label-md font-semibold hover:bg-surface-container-high transition-colors text-sm"
                >
                  <Icon name="login" className="text-[18px]" />
                  <span>Sign In</span>
                </Link>
                <Link
                  to="/register"
                  className="hidden md:inline-flex items-center px-3.5 py-1.5 rounded-xl bg-secondary-container text-on-secondary-fixed font-label-md font-bold hover:bg-secondary/20 transition-colors text-sm shadow-sm"
                >
                  Register
                </Link>
              </div>
            )}

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative p-2 rounded-xl text-on-surface hover:bg-surface-container-high transition-colors hidden sm:flex"
            >
              <Icon name="favorite" className="text-[24px]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-on-tertiary-container text-surface-container-lowest font-label-sm text-[10px] flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              aria-label="Shopping Cart"
              className="flex items-center gap-space-sm bg-primary-container text-on-primary px-3 sm:px-space-md py-2.5 rounded-xl hover:bg-primary transition-colors shadow-header"
            >
              <div className="relative flex items-center justify-center">
                <Icon name="shopping_basket" className="text-[20px]" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-[10px] flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="hidden md:inline-block font-label-md text-label-md font-medium text-on-primary whitespace-nowrap">
                {cartCount > 0
                  ? `₹${cartTotal.toLocaleString('en-IN')} · ${cartCount} items`
                  : 'Cart'}
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile Search Drawer */}
        {mobileSearchOpen && (
          <div className="lg:hidden px-4 pb-3 bg-surface-container-lowest border-t border-outline-variant/40">
            <form onSubmit={handleSearchSubmit} className="pt-2.5">
              <div className="w-full flex items-center bg-surface-container-low rounded-xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-primary-container">
                <Icon name="search" className="text-on-surface-variant mr-2 text-[20px]" />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search healthy foods..."
                  className="w-full bg-transparent text-on-surface placeholder:text-on-surface-variant text-body-sm font-body-sm focus:outline-none"
                />
              </div>
            </form>
          </div>
        )}

        {/* Desktop Category Strip */}
        <div className="hidden lg:block bg-surface-container-low shadow-header">
          <div className="max-w-7xl mx-auto px-margin">
            <nav
              aria-label="Primary categories"
              className="flex items-center gap-space-md py-2 overflow-x-auto no-scrollbar"
            >
              {CATEGORY_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    [
                      'px-space-sm py-1.5 rounded-lg transition-colors whitespace-nowrap font-label-md text-label-md flex items-center gap-1',
                      isActive
                        ? 'text-primary font-bold bg-surface-container-highest'
                        : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high',
                    ].join(' ')
                  }
                >
                  {item.icon && (
                    <Icon
                      name={item.icon}
                      className={`text-[16px] ${item.iconClass || ''}`}
                    />
                  )}
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        </div>

        {/* Mobile Slide-Down Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-surface-container-lowest border-t border-outline-variant/40 shadow-ambient max-h-[75vh] overflow-y-auto">
            <nav
              aria-label="Mobile menu"
              className="px-4 py-3 flex flex-col gap-1"
            >
              {currentUser ? (
                <div className="p-3 mb-2 rounded-2xl bg-surface-container-low border border-surface-container flex items-center justify-between">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {userProfile?.photoURL ? (
                      <img
                        src={userProfile.photoURL}
                        alt={userProfile.displayName}
                        className="w-9 h-9 rounded-full object-cover ring-1 ring-primary/20"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-sm">
                        {userProfile?.displayName?.charAt(0).toUpperCase() || 'U'}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-label-md font-bold text-primary truncate text-sm">
                        {userProfile?.displayName}
                      </p>
                      <p className="font-label-sm text-xs text-on-surface-variant truncate">
                        {userProfile?.email}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      logout()
                      setMobileMenuOpen(false)
                    }}
                    className="p-1.5 text-error hover:bg-error/10 rounded-lg cursor-pointer"
                    title="Sign Out"
                  >
                    <Icon name="logout" className="text-[20px]" />
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2 mb-3">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-primary text-primary font-label-md font-semibold text-center hover:bg-primary/5 transition-colors text-sm"
                  >
                    <Icon name="login" className="text-[18px]" />
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-primary text-on-primary font-label-md font-semibold text-center hover:bg-primary-container transition-colors text-sm shadow-sm"
                  >
                    <Icon name="person_add" className="text-[18px]" />
                    Register
                  </Link>
                </div>
              )}
              {CATEGORY_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    [
                      'px-3.5 py-2.5 rounded-xl font-label-lg text-label-lg flex items-center justify-between transition-colors',
                      isActive
                        ? 'bg-secondary-container text-on-secondary-container font-semibold'
                        : 'text-on-surface hover:bg-surface-container-low',
                    ].join(' ')
                  }
                >
                  <span className="flex items-center gap-2">
                    {item.icon && (
                      <Icon
                        name={item.icon}
                        className={`text-[18px] ${item.iconClass || ''}`}
                      />
                    )}
                    {item.label}
                  </span>
                  <Icon name="chevron_right" className="text-[18px] text-outline" />
                </NavLink>
              ))}
              <div className="mt-2 pt-2 border-t border-outline-variant/40 flex flex-col gap-1">
                <Link
                  to="/track-order"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-low flex items-center gap-2"
                >
                  <Icon name="local_shipping" className="text-[18px]" />
                  Track Order
                </Link>
                <Link
                  to="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2.5 rounded-xl font-label-md text-label-md text-on-surface-variant hover:bg-surface-container-low flex items-center gap-2"
                >
                  <Icon name="info" className="text-[18px]" />
                  About Us &amp; Contact
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface-container-lowest/95 backdrop-blur-md shadow-[0_-2px_10px_rgba(0,0,0,0.05)] px-space-sm py-2 pb-safe"
      >
        <div className="flex items-center justify-around">
          {MOBILE_BOTTOM_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                [
                  'flex flex-col items-center py-1 relative min-w-[52px] transition-colors',
                  isActive
                    ? 'text-primary font-bold'
                    : 'text-on-surface-variant hover:text-on-surface',
                ].join(' ')
              }
            >
              <Icon name={item.icon} className="text-[22px]" />
              {item.showBadge && cartCount > 0 && (
                <span className="absolute top-0 right-1.5 w-3.5 h-3.5 rounded-full bg-secondary text-on-secondary font-label-sm text-[9px] flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
              <span className="font-label-sm text-[11px]">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  )
}
