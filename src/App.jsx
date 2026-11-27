import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MainLayout } from './components/layout'
import { AdminLayout } from './components/layout/AdminLayout'
import { StoreProvider } from './context/StoreContext'
import { AuthProvider } from './context/AuthContext'
import { ProtectedRoute } from './components/auth'
import { DesignSystemPage } from './pages/DesignSystemPage'
import { HomePage } from './pages/HomePage'
import CategoriesPage from './pages/CategoriesPage'
import ProductListingPage from './pages/ProductListingPage'
import ProductDetailsPage from './pages/ProductDetailsPage'
import SearchPage from './pages/SearchPage'
import CartPage from './pages/CartPage'
import WishlistPage from './pages/WishlistPage'
import CheckoutPage from './pages/CheckoutPage'
import OrderConfirmationPage from './pages/OrderConfirmationPage'
import OrderTrackingPage from './pages/OrderTrackingPage'
import AuthPage from './pages/AuthPage'
import AccountPage from './pages/AccountPage'
import AboutContactPage from './pages/AboutContactPage'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminProductsPage from './pages/admin/AdminProductsPage'
import AdminOrdersPage from './pages/admin/AdminOrdersPage'
import { RoutePlaceholderPage } from './pages/RoutePlaceholderPage'

function App() {
  return (
    <AuthProvider>
      <StoreProvider>
        <BrowserRouter>
          <Routes>
            {/* Main Storefront Routes */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/design-system" element={<DesignSystemPage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/shop" element={<ProductListingPage />} />
              <Route path="/category/:slug" element={<ProductListingPage />} />
              <Route path="/product/:slug" element={<ProductDetailsPage />} />
              <Route path="/offers" element={<ProductListingPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
              <Route path="/track-order" element={<OrderTrackingPage />} />
              <Route path="/login" element={<AuthPage />} />
              <Route path="/register" element={<AuthPage />} />
              <Route
                path="/account"
                element={
                  <ProtectedRoute>
                    <AccountPage />
                  </ProtectedRoute>
                }
              />
              <Route path="/about" element={<AboutContactPage />} />
              <Route path="/contact" element={<AboutContactPage />} />
              <Route path="*" element={<RoutePlaceholderPage title="Page Not Found" />} />
            </Route>

            {/* Admin Backoffice Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboardPage />} />
              <Route path="products" element={<AdminProductsPage />} />
              <Route path="orders" element={<AdminOrdersPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </StoreProvider>
    </AuthProvider>
  )
}

export default App
