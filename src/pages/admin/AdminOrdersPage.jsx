import { useState } from 'react'
import { useStore } from '../../context/StoreContext'

export default function AdminOrdersPage() {
  const { orders } = useStore()
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredOrders = orders.filter((o) => {
    if (filterStatus === 'all') return true
    return o.status.toLowerCase().includes(filterStatus.toLowerCase())
  })

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="font-headline-lg text-headline-lg font-bold text-primary tracking-tight">
          Dispatch & Order Management
        </h1>
        <p className="font-body-md text-on-surface-variant mt-1">
          Monitor incoming metro harvest orders and cold-chain deliveries.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {['all', 'Harvesting', 'In Transit', 'Delivered'].map((st) => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`px-4 py-2 rounded-xl font-label-md font-semibold transition-all capitalize ${
              filterStatus === st
                ? 'bg-primary text-on-primary shadow-sm'
                : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {st === 'all' ? 'All Orders' : st}
          </button>
        ))}
      </div>

      {/* Orders List Cards */}
      <div className="space-y-4">
        {filteredOrders.map((ord) => (
          <div
            key={ord.id}
            className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-surface-container/60 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-surface-container">
              <div>
                <span className="font-title-md font-bold text-primary block leading-tight">
                  Order #{ord.id}
                </span>
                <span className="text-label-sm text-on-surface-variant">
                  Date: {ord.date} • Express 3-Hour Delivery
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-fixed text-label-sm font-bold">
                  {ord.status}
                </span>
                <span className="font-headline-sm font-bold text-primary">₹{ord.total}</span>
              </div>
            </div>

            {/* Delivery address & Courier */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-body-sm text-on-surface-variant bg-surface-container-low/50 p-4 rounded-xl">
              <div>
                <strong className="text-primary block font-semibold mb-0.5">Destination:</strong>
                <p>
                  {ord.address
                    ? `${ord.address.name}, ${ord.address.street}, ${ord.address.city}`
                    : 'Aarav Sharma, Flat 402, Indiranagar, Bengaluru'}
                </p>
              </div>
              <div>
                <strong className="text-primary block font-semibold mb-0.5">Fleet Courier:</strong>
                <p>{ord.deliveryPartner || 'FreshExpress Fleet Courier #12'}</p>
              </div>
            </div>

            {/* Items summary */}
            <div className="divide-y divide-surface-container pt-1">
              {ord.items?.map((item, idx) => (
                <div key={idx} className="py-2.5 flex items-center justify-between text-body-sm">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-10 h-10 rounded-lg object-cover bg-surface-container"
                    />
                    <span>
                      {item.name} × <strong>{item.qty}</strong> ({item.weight})
                    </span>
                  </div>
                  <span className="font-semibold text-primary">₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
