import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { Breadcrumbs, Container, Icon } from '../components/ui'

export default function AccountPage() {
  const { user, orders, addresses, addAddress, showToast } = useStore()
  const [activeTab, setActiveTab] = useState('orders')
  const [newAddrModal, setNewAddrModal] = useState(false)
  const [newAddr, setNewAddr] = useState({
    name: user?.name || 'Aarav Sharma',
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
              <div className="w-16 h-16 rounded-full bg-primary text-secondary-fixed flex items-center justify-center font-headline-sm font-bold shadow-md">
                {user?.name ? user.name[0] : 'U'}
              </div>
              <div className="min-w-0">
                <h2 className="font-title-md text-title-md text-primary font-bold truncate">
                  {user?.name || 'Valued Member'}
                </h2>
                <p className="text-body-sm text-on-surface-variant truncate">{user?.email}</p>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed text-[11px] font-bold mt-1">
                  {user?.tier || 'Gold Nature Member'}
                </span>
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

            <div className="pt-2 border-t border-surface-container">
              <Link
                to="/admin"
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl font-label-md font-semibold text-secondary hover:bg-secondary-container/30 transition-colors"
              >
                <Icon name="admin_panel_settings" size={20} />
                <span>Admin Operations Portal</span>
              </Link>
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
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-surface-container/60 space-y-4">
              <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                Profile Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container">
                  <span className="text-label-sm text-on-surface-variant block">Full Name</span>
                  <p className="font-title-md font-bold text-primary mt-1">{user?.name}</p>
                </div>
                <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container">
                  <span className="text-label-sm text-on-surface-variant block">Email Address</span>
                  <p className="font-title-md font-bold text-primary mt-1">{user?.email}</p>
                </div>
                <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container">
                  <span className="text-label-sm text-on-surface-variant block">Phone Number</span>
                  <p className="font-title-md font-bold text-primary mt-1">{user?.phone}</p>
                </div>
                <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container">
                  <span className="text-label-sm text-on-surface-variant block">Membership</span>
                  <p className="font-title-md font-bold text-secondary mt-1">{user?.tier}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Container>
  )
}
