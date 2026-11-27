import { Link } from 'react-router-dom'
import { ADMIN_STATS, ADMIN_RECENT_ORDERS } from '../../data/catalogData'
import { Icon } from '../../components/ui'

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-lg text-headline-lg font-bold text-primary tracking-tight">
            Farm Operations Dashboard
          </h1>
          <p className="font-body-md text-on-surface-variant mt-1">
            Real-time harvest metrics, inventory alerts, and 3-hour dispatch telemetry.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/admin/products"
            className="bg-primary hover:bg-primary-container text-on-primary px-4 py-2.5 rounded-xl font-label-md font-semibold inline-flex items-center gap-2 transition-all shadow-sm"
          >
            <Icon name="add" size={18} className="text-secondary-fixed" />
            <span>Add Produce</span>
          </Link>
        </div>
      </div>

      {/* 4 KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* KPI 1 */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-surface-container/60 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-label-sm uppercase font-bold text-on-surface-variant">
              Today Revenue
            </span>
            <div className="w-10 h-10 rounded-xl bg-secondary-container text-on-secondary-fixed flex items-center justify-center">
              <Icon name="payments" size={20} />
            </div>
          </div>
          <p className="font-headline-lg text-headline-lg font-bold text-primary">
            {ADMIN_STATS.todayRevenue}
          </p>
          <div className="flex items-center gap-1.5 text-secondary font-label-sm font-semibold">
            <Icon name="trending_up" size={16} />
            <span>{ADMIN_STATS.revenueGrowth}</span>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-surface-container/60 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-label-sm uppercase font-bold text-on-surface-variant">
              Active Orders
            </span>
            <div className="w-10 h-10 rounded-xl bg-secondary-container text-on-secondary-fixed flex items-center justify-center">
              <Icon name="local_shipping" size={20} />
            </div>
          </div>
          <p className="font-headline-lg text-headline-lg font-bold text-primary">
            {ADMIN_STATS.activeOrders}
          </p>
          <p className="text-label-sm text-secondary font-semibold">{ADMIN_STATS.activeOrdersSub}</p>
        </div>

        {/* KPI 3 */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-surface-container/60 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-label-sm uppercase font-bold text-on-surface-variant">
              Active Customers
            </span>
            <div className="w-10 h-10 rounded-xl bg-surface-container text-primary flex items-center justify-center">
              <Icon name="group" size={20} />
            </div>
          </div>
          <p className="font-headline-lg text-headline-lg font-bold text-primary">
            {ADMIN_STATS.totalCustomers}
          </p>
          <p className="text-label-sm text-on-surface-variant font-medium">
            {ADMIN_STATS.customerGrowth}
          </p>
        </div>

        {/* KPI 4 */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-surface-container/60 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-label-sm uppercase font-bold text-on-surface-variant">
              Inventory Alerts
            </span>
            <div className="w-10 h-10 rounded-xl bg-tertiary-container text-tertiary-fixed flex items-center justify-center">
              <Icon name="warning" size={20} />
            </div>
          </div>
          <p className="font-headline-lg text-headline-lg font-bold text-tertiary-container">
            {ADMIN_STATS.inventoryAlerts}
          </p>
          <p className="text-label-sm text-on-surface-variant font-medium">
            {ADMIN_STATS.inventorySub}
          </p>
        </div>
      </div>

      {/* Revenue Analytics Graph & Dispatch Telemetry Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-surface-container-lowest p-6 md:p-8 rounded-2xl shadow-sm border border-surface-container/60 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-title-md font-bold text-primary">Hourly Dispatch Volume</h2>
            <span className="text-label-sm bg-surface-container px-3 py-1 rounded-full text-secondary font-semibold">
              Peak: 8 AM - 11 AM
            </span>
          </div>

          {/* Simulated chart bars */}
          <div className="h-48 flex items-end gap-3 pt-6 pb-2 border-b border-surface-container">
            {[35, 60, 95, 80, 50, 40, 75, 88, 65, 45, 30, 20].map((val, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group">
                <span className="text-[10px] text-outline opacity-0 group-hover:opacity-100 transition-opacity">
                  {val}
                </span>
                <div
                  className="w-full bg-secondary-container hover:bg-primary transition-all rounded-t-md"
                  style={{ height: `${val}%` }}
                ></div>
                <span className="text-[10px] text-on-surface-variant mt-1">{idx * 2}:00</span>
              </div>
            ))}
          </div>
          <p className="text-label-sm text-on-surface-variant">
            Data reflects total orders processed across metro zones 1 through 5.
          </p>
        </div>

        {/* Cold-Chain Hub Live Health */}
        <div className="lg:col-span-4 bg-surface-container-low p-6 rounded-2xl border border-surface-container space-y-4">
          <h3 className="font-title-md font-bold text-primary">Cold Chain Hub Status</h3>
          <div className="space-y-3 text-body-sm">
            <div className="p-3 rounded-xl bg-surface-container-lowest flex items-center justify-between">
              <span>Main Chill Room (Zone A)</span>
              <strong className="text-secondary font-semibold">3.8°C (Optimal)</strong>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-lowest flex items-center justify-between">
              <span>Ripening Chambers (Zone B)</span>
              <strong className="text-secondary font-semibold">14.2°C (Active)</strong>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-lowest flex items-center justify-between">
              <span>Fleet Battery Status</span>
              <strong className="text-primary font-semibold">92% Charged</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-surface-container/60 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-surface-container">
          <h2 className="font-title-md font-bold text-primary">Recent Express Orders</h2>
          <Link
            to="/admin/orders"
            className="text-label-md font-semibold text-secondary hover:underline flex items-center gap-1"
          >
            <span>View All Orders</span>
            <Icon name="arrow_forward" size={16} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-body-sm">
            <thead>
              <tr className="border-b border-surface-container text-label-sm text-outline font-semibold">
                <th className="py-3 px-2">Order ID</th>
                <th className="py-3 px-2">Customer</th>
                <th className="py-3 px-2">Zone</th>
                <th className="py-3 px-2">Items</th>
                <th className="py-3 px-2">Amount</th>
                <th className="py-3 px-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container">
              {ADMIN_RECENT_ORDERS.map((ord) => (
                <tr key={ord.id} className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="py-3 px-2 font-bold text-primary">{ord.id}</td>
                  <td className="py-3 px-2 text-on-surface">{ord.customer}</td>
                  <td className="py-3 px-2 text-on-surface-variant">{ord.zone}</td>
                  <td className="py-3 px-2 text-on-surface-variant">{ord.itemsCount} items</td>
                  <td className="py-3 px-2 font-bold text-primary">₹{ord.total}</td>
                  <td className="py-3 px-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed text-[11px] font-bold">
                      {ord.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
