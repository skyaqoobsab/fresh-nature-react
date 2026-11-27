import { useState } from 'react'
import { Outlet, Link, NavLink } from 'react-router-dom'
import { Icon, Toast } from '../ui'

export function AdminLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  const navLinks = [
    { label: 'Dashboard', to: '/admin', icon: 'dashboard', end: true },
    { label: 'Products & Inventory', to: '/admin/products', icon: 'inventory_2' },
    { label: 'Orders & Dispatch', to: '/admin/orders', icon: 'local_shipping' },
  ]

  return (
    <div className="min-h-screen bg-surface flex text-on-surface">
      {/* Desktop Aside Sidebar */}
      <aside className="hidden lg:flex flex-col w-72 bg-surface-container-lowest border-r border-surface-container shrink-0 min-h-screen justify-between p-6">
        <div className="space-y-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-secondary-fixed shadow-sm">
              <Icon name="eco" size={24} />
            </div>
            <div>
              <span className="font-title-md font-bold text-primary block leading-none">
                Fresh Nature
              </span>
              <span className="text-[11px] font-semibold text-secondary uppercase tracking-wider block mt-0.5">
                Admin Console
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5 pt-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl font-label-md font-semibold transition-all ${
                    isActive
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`
                }
              >
                <Icon name={link.icon} size={20} />
                <span>{link.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Footer / Exit Back to Store */}
        <div className="pt-6 border-t border-surface-container space-y-2">
          <Link
            to="/"
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl font-label-md font-semibold text-primary hover:bg-surface-container-low transition-colors"
          >
            <Icon name="arrow_back" size={18} />
            <span>Return to Storefront</span>
          </Link>
          <div className="px-4 py-2 text-label-sm text-outline">
            <span>Node v1.0 • Cold Chain Active</span>
          </div>
        </div>
      </aside>

      {/* Main Content Container */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-surface-container-lowest border-b border-surface-container px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-surface-container-low text-primary"
            >
              <Icon name="menu" size={22} />
            </button>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse"></span>
              <span className="font-label-md font-semibold text-primary hidden sm:inline">
                Metro Hub #1 (Indiranagar) Online
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 text-label-md font-semibold text-secondary hover:text-primary transition-colors"
            >
              <Icon name="visibility" size={18} />
              <span>View Live Store</span>
            </Link>
            <div className="w-8 h-8 rounded-full bg-primary text-secondary-fixed flex items-center justify-center font-bold text-label-sm">
              AD
            </div>
          </div>
        </header>

        {/* Body Content */}
        <main className="p-6 md:p-8 flex-1">
          <Outlet />
        </main>
      </div>

      {/* Mobile Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-primary/40 backdrop-blur-sm"
            onClick={() => setMobileSidebarOpen(false)}
          ></div>
          <div className="relative w-72 bg-surface-container-lowest h-full p-6 shadow-2xl z-10 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="font-title-md font-bold text-primary">Admin Menu</span>
                <button
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-1 rounded-full hover:bg-surface-container text-outline"
                >
                  <Icon name="close" size={20} />
                </button>
              </div>
              <nav className="space-y-1.5">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.end}
                    onClick={() => setMobileSidebarOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-3 rounded-xl font-label-md font-semibold transition-all ${
                        isActive
                          ? 'bg-primary text-on-primary'
                          : 'text-on-surface-variant hover:bg-surface-container-low'
                      }`
                    }
                  >
                    <Icon name={link.icon} size={20} />
                    <span>{link.label}</span>
                  </NavLink>
                ))}
              </nav>
            </div>
            <Link
              to="/"
              onClick={() => setMobileSidebarOpen(false)}
              className="flex items-center gap-2 text-label-md font-semibold text-primary pt-4 border-t border-surface-container"
            >
              <Icon name="arrow_back" size={18} />
              <span>Return to Storefront</span>
            </Link>
          </div>
        </div>
      )}

      <Toast />
    </div>
  )
}
