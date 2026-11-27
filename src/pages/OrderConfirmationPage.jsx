import { useLocation, Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { Container, Icon } from '../components/ui'

export default function OrderConfirmationPage() {
  const location = useLocation()
  const { orders } = useStore()

  const orderId = location.state?.orderId || orders[0]?.id || 'ORD-849204'
  const currentOrder = orders.find((o) => o.id === orderId) || orders[0]

  return (
    <Container className="py-12 max-w-3xl">
      <div className="bg-surface-container-lowest rounded-3xl p-6 md:p-10 shadow-sm border border-surface-container/60 text-center space-y-6">
        {/* Animated Checkmark Badge */}
        <div className="w-20 h-20 rounded-full bg-secondary-container text-on-secondary-fixed flex items-center justify-center mx-auto shadow-md animate-bounce">
          <Icon name="check_circle" size={48} filled />
        </div>

        <div className="space-y-2">
          <span className="px-3 py-1 rounded-full bg-surface-container text-secondary font-label-sm font-bold uppercase tracking-wider">
            Order Harvest Confirmed
          </span>
          <h1 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
            Thank you! Your Harvest is on its Way.
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-lg mx-auto">
            Order <strong className="text-primary font-semibold">#{currentOrder.id}</strong> has
            been received. Our farmers are picking your produce right now for 3-hour cold delivery.
          </p>
        </div>

        {/* ETA & Telemetry Card */}
        <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container/60 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div>
            <span className="text-label-sm text-on-surface-variant block">Estimated Delivery</span>
            <p className="font-title-md font-bold text-primary mt-1 flex items-center gap-1">
              <Icon name="bolt" size={16} className="text-secondary" />
              Today, within 3 Hours
            </p>
          </div>
          <div>
            <span className="text-label-sm text-on-surface-variant block">Total Paid</span>
            <p className="font-title-md font-bold text-primary mt-1">₹{currentOrder.total}</p>
          </div>
          <div>
            <span className="text-label-sm text-on-surface-variant block">Quality Guarantee</span>
            <p className="font-title-md font-bold text-secondary mt-1 flex items-center gap-1">
              <Icon name="verified" size={16} />
              100% Organic Sealed
            </p>
          </div>
        </div>

        {/* Order Items Preview */}
        {currentOrder.items && currentOrder.items.length > 0 && (
          <div className="space-y-3 text-left pt-2">
            <h3 className="font-label-md font-bold text-primary uppercase tracking-wider">
              Harvested Items ({currentOrder.items.length})
            </h3>
            <div className="divide-y divide-surface-container border border-surface-container rounded-xl overflow-hidden">
              {currentOrder.items.map((item, idx) => (
                <div key={idx} className="p-3.5 flex items-center justify-between bg-surface-container-low/40">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-lg object-cover bg-surface-container shrink-0"
                    />
                    <div>
                      <p className="font-title-md text-title-md font-semibold text-primary">
                        {item.name}
                      </p>
                      <p className="text-label-sm text-on-surface-variant">
                        Qty: {item.qty} • {item.weight}
                      </p>
                    </div>
                  </div>
                  <span className="font-headline-sm text-headline-sm font-bold text-primary">
                    ₹{item.price * item.qty}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <Link
            to={`/track-order?id=${currentOrder.id}`}
            className="w-full sm:w-auto bg-primary hover:bg-primary-container text-on-primary px-8 py-3.5 rounded-xl font-label-md font-semibold transition-all inline-flex items-center justify-center gap-2 shadow-sm"
          >
            <Icon name="local_shipping" size={20} className="text-secondary-fixed" />
            <span>Track Delivery Live</span>
          </Link>
          <Link
            to="/categories"
            className="w-full sm:w-auto bg-surface-container-high hover:bg-surface-dim text-on-surface px-8 py-3.5 rounded-xl font-label-md font-semibold transition-all inline-flex items-center justify-center gap-2"
          >
            <Icon name="storefront" size={20} />
            <span>Continue Shopping</span>
          </Link>
        </div>
      </div>
    </Container>
  )
}
