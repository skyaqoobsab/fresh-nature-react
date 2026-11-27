import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { useAuth } from '../context/AuthContext'
import { Breadcrumbs, Container, Icon } from '../components/ui'

export default function AccountPage() {
  const { user, orders, addresses, addAddress, showToast } = useStore()
  const { currentUser, userProfile, logout } = useAuth()
  const navigate = useNavigate()

  const displayName = userProfile?.displayName || user?.name || 'Valued Member'
  const displayEmail = userProfile?.email || user?.email || 'member@freshnature.com'
  const isGoogleUser = userProfile?.isGoogleUser || false

  const handleLogout = async () => {
    try {
      await logout()
      showToast('Signed out successfully.')
      navigate('/login')
    } catch {
      showToast('Error signing out.')
    }
  }

  const [activeTab, setActiveTab] = useState('orders')
  const [newAddrModal, setNewAddrModal] = useState(false)
  const [newAddr, setNewAddr] = useState({
    name: displayName,
    phone: user?.phone || '+91 98765 43210',
    type: 'Home',
    street: '',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    landmark: '',
  })

  const handleSaveAddress = (e) => {
    e.preventDefault()
    if (!newAddr.street || !newAddr.pincode) return
    addAddress(newAddr)
    setNewAddrModal(false)
    showToast('New address saved!')
  }

  return (
    <Container className="py-space-md">
      <Breadcrumbs items={[{ label: 'My Account' }]} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-16">
        {/* Left Sidebar: Profile card & Navigation */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-surface-container/60 space-y-4">
            <div className="flex items-center gap-4">
              {userProfile?.photoURL ? (
                <img
                  src={userProfile.photoURL}
                  alt={displayName}
                  className="w-16 h-16 rounded-full object-cover shadow-md ring-2 ring-primary/20"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-primary text-secondary-fixed flex items-center justify-center font-headline-sm font-bold shadow-md">
                  {displayName ? displayName.charAt(0).toUpperCase() : 'U'}
                </div>
              )}
              <div className="min-w-0">
                <h2 className="font-title-md text-title-md text-primary font-bold truncate">
                  {displayName}
                </h2>
                <p className="text-body-sm text-on-surface-variant truncate">{displayEmail}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed text-[11px] font-bold">
                    {user?.tier || 'Gold Nature Member'}
                  </span>
                  {isGoogleUser && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface text-[10px] font-medium border border-outline-variant/50">
                      <svg className="w-3 h-3" viewBox="0 0 24 24">
                        <path
                          fill="#4285F4"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                        />
                      </svg>
                      Google
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-surface-container space-y-1">
              {[
                { id: 'orders', label: 'My Orders', icon: 'local_shipping', count: orders.length },
                {
                  id: 'addresses',
                  label: 'Saved Addresses',
                  icon: 'location_on',
                  count: addresses.length,
                },
                { id: 'profile', label: 'Profile Settings', icon: 'person' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-label-md font-semibold transition-colors text-left ${
                    activeTab === tab.id
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon name={tab.icon} size={20} />
                    <span>{tab.label}</span>
                  </span>
                  {tab.count !== undefined && (
                    <span
                      className={`text-label-sm px-2 py-0.5 rounded-full ${
                        activeTab === tab.id
                          ? 'bg-primary-container text-on-primary'
                          : 'bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-surface-container space-y-1">
              <Link
                to="/admin"
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl font-label-md font-semibold text-secondary hover:bg-secondary-container/30 transition-colors"
              >
                <Icon name="admin_panel_settings" size={20} />
                <span>Admin Operations Portal</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl font-label-md font-semibold text-error hover:bg-error/10 transition-colors cursor-pointer text-left"
              >
                <Icon name="logout" size={20} />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="lg:col-span-8">
          {activeTab === 'orders' && (
            /* ORDERS TAB */
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                  Order & Harvest History
                </h2>
                <span className="text-label-sm text-on-surface-variant">
                  {orders.length} lifetime orders
                </span>
              </div>

              {orders.map((order) => (
                <div
                  key={order.id}
                  className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-surface-container/60 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-surface-container">
                    <div>
                      <span className="font-title-md font-bold text-primary block leading-tight">
                        Order #{order.id}
                      </span>
                      <span className="text-label-sm text-on-surface-variant">
                        Placed on {order.date} • Express 3-Hour
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-fixed text-label-sm font-bold">
                        {order.status}
                      </span>
                      <span className="font-title-md font-bold text-primary">₹{order.total}</span>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="space-y-2">
                    {order.items?.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-body-sm">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-10 h-10 rounded-lg object-cover bg-surface-container"
                          />
                          <span>
                            {item.name} <strong className="text-primary font-medium">×{item.qty}</strong>
                          </span>
                        </div>
                        <span className="font-medium text-on-surface">₹{item.price * item.qty}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-surface-container flex items-center justify-between">
                    <span className="text-label-sm text-secondary font-medium">
                      {order.eta || '3-Hour Cold Delivery'}
                    </span>
                    <Link
                      to={`/track-order?id=${order.id}`}
                      className="inline-flex items-center gap-1.5 bg-surface-container-low hover:bg-surface-container px-4 py-2 rounded-xl text-label-md font-semibold text-primary transition-colors"
                    >
                      <Icon name="local_shipping" size={16} />
                      <span>Track Live</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'addresses' && (
            /* ADDRESSES TAB */
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                  Saved Addresses
                </h2>
                <button
                  onClick={() => setNewAddrModal(true)}
                  className="bg-primary hover:bg-primary-container text-on-primary px-4 py-2 rounded-xl text-label-md font-semibold transition-all inline-flex items-center gap-1.5"
                >
                  <Icon name="add" size={18} />
                  <span>Add New Address</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-surface-container/60 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-title-md font-bold text-primary">{addr.name}</span>
                      <span className="font-label-sm text-[11px] bg-secondary-container text-on-secondary-fixed px-2.5 py-0.5 rounded-full font-bold">
                        {addr.type}
                      </span>
                    </div>
                    <p className="text-body-sm text-on-surface-variant">
                      {addr.street}, {addr.city} - {addr.pincode}
                    </p>
                    <p className="text-label-sm text-secondary font-medium">Phone: {addr.phone}</p>
                  </div>
                ))}
              </div>

              {newAddrModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/40 backdrop-blur-sm">
                  <form
                    onSubmit={handleSaveAddress}
                    className="bg-surface-container-lowest rounded-2xl p-6 max-w-md w-full shadow-2xl border border-surface-container space-y-3"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-surface-container">
                      <h3 className="font-title-md font-bold text-primary">New Address</h3>
                      <button
                        type="button"
                        onClick={() => setNewAddrModal(false)}
                        className="text-outline hover:text-on-surface"
                      >
                        <Icon name="close" size={20} />
                      </button>
                    </div>
                    <input
                      type="text"
                      placeholder="Recipient Name"
                      value={newAddr.name}
                      onChange={(e) => setNewAddr({ ...newAddr, name: e.target.value })}
                      required
                      className="w-full bg-surface-container-low p-2.5 rounded-xl border border-surface-container text-body-sm"
                    />
                    <input
                      type="text"
                      placeholder="Street Address"
                      value={newAddr.street}
                      onChange={(e) => setNewAddr({ ...newAddr, street: e.target.value })}
                      required
                      className="w-full bg-surface-container-low p-2.5 rounded-xl border border-surface-container text-body-sm"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Pincode"
                        value={newAddr.pincode}
                        onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                        required
                        className="bg-surface-container-low p-2.5 rounded-xl border border-surface-container text-body-sm"
                      />
                      <input
                        type="text"
                        placeholder="City"
                        value={newAddr.city}
                        onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                        required
                        className="bg-surface-container-low p-2.5 rounded-xl border border-surface-container text-body-sm"
                      />
                    </div>
                    <div className="pt-2 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setNewAddrModal(false)}
                        className="px-4 py-2 rounded-xl text-on-surface-variant font-label-md"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-primary hover:bg-primary-container text-on-primary px-5 py-2 rounded-xl font-label-md font-semibold"
                      >
                        Save Address
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            /* PROFILE SETTINGS TAB */
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-surface-container/60 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                    Profile Information
                  </h2>
                  <p className="text-body-sm text-on-surface-variant mt-1">
                    Manage your Fresh Nature account details and authentication session.
                  </p>
                </div>
                {currentUser && (
                  <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-label-sm font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                    Active Session
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container">
                  <span className="text-label-sm text-on-surface-variant block">Full Name</span>
                  <p className="font-title-md font-bold text-primary mt-1">{displayName}</p>
                </div>
                <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container">
                  <span className="text-label-sm text-on-surface-variant block">Email Address</span>
                  <p className="font-title-md font-bold text-primary mt-1">{displayEmail}</p>
                </div>
                <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container">
                  <span className="text-label-sm text-on-surface-variant block">Authentication Method</span>
                  <p className="font-title-md font-bold text-primary mt-1">
                    {isGoogleUser ? 'Google OAuth 2.0' : 'Email & Password'}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container">
                  <span className="text-label-sm text-on-surface-variant block">Membership Status</span>
                  <p className="font-title-md font-bold text-secondary mt-1">{user?.tier || 'Gold Nature Member'}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-surface-container flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-body-sm text-on-surface-variant">
                  Signed in as <strong className="text-on-surface">{displayEmail}</strong>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-error/30 text-error hover:bg-error/10 font-label-md font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Icon name="logout" size={18} />
                  <span>Sign Out of Account</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Container>
  )
}
