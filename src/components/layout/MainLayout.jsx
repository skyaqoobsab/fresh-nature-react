import { Outlet } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { Toast } from '../ui'

/**
 * Shared application shell wrapping fixed Navbar, page Outlet, and Footer.
 */
export function MainLayout() {
  const { wishlistCount, cartCount, cartTotal } = useStore()

  return (
    <div className="bg-surface font-body-md text-body-md text-on-surface flex flex-col min-h-screen">
      <Navbar
        wishlistCount={wishlistCount}
        cartCount={cartCount}
        cartTotal={cartTotal}
      />
      <main className="w-full pt-32 lg:pt-40 pb-20 md:pb-12 bg-surface flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toast />
    </div>
  )
}
