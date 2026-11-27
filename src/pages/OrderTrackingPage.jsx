import { useSearchParams } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { Breadcrumbs, Container, Icon } from '../components/ui'

export default function OrderTrackingPage() {
  const [searchParams] = useSearchParams()
  const { orders } = useStore()

  const orderId = searchParams.get('id') || orders[0]?.id || 'ORD-849204'
  const order = orders.find((o) => o.id === orderId) || orders[0]

  return (
    <Container className="py-space-md max-w-4xl">
      <Breadcrumbs
        items={[
          { label: 'My Account', to: '/account' },
          { label: `Tracking #${order.id}` },
        ]}
      />

      <div className="space-y-6 pb-16">
        {/* Header Telemetry Card */}
        <section className="bg-surface-container-lowest rounded-2xl p-6 md:p-8 shadow-sm border border-surface-container/60 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-surface-container">
            <div>
              <span className="font-label-sm text-secondary font-bold uppercase tracking-wider">
                Live Cold-Chain Tracking
              </span>
              <h1 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
                Order #{order.id}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm font-bold shadow-sm">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                {order.status}
              </span>
            </div>
          </div>

          {/* Telemetry Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container">
              <span className="font-label-sm text-on-surface-variant flex items-center gap-1">
                <Icon name="nest_clock_farsight_analog" size={16} className="text-secondary" />
                Delivery ETA
              </span>
              <p className="font-title-md font-bold text-primary mt-1">
                {order.eta || 'Today, within 3 Hours'}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container">
              <span className="font-label-sm text-on-surface-variant flex items-center gap-1">
                <Icon name="thermostat" size={16} className="text-secondary" />
                Transit Temperature
              </span>
              <p className="font-title-md font-bold text-primary mt-1">
                {order.temperature || '4.2°C (Optimal Cold Chain)'}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container">
              <span className="font-label-sm text-on-surface-variant flex items-center gap-1">
                <Icon name="two_wheeler" size={16} className="text-secondary" />
                Courier Partner
              </span>
              <p className="font-title-md font-bold text-primary mt-1 truncate">
                {order.deliveryPartner || 'FreshExpress Fleet #42'}
              </p>
            </div>
          </div>
        </section>

        {/* Timeline Tracking Stepper */}
        <section className="bg-surface-container-lowest rounded-2xl p-6 md:p-8 shadow-sm border border-surface-container/60 space-y-6">
          <h2 className="font-title-md text-title-md text-primary font-bold">
            Harvest Journey Milestones
          </h2>

          <div className="space-y-6 pl-4 border-l-2 border-secondary/40 ml-4">
            {(
              order.timeline || [
                {
                  title: 'Order Harvested & Packed',
                  time: '2:15 PM',
                  desc: 'Handpicked from organic greenhouse co-op.',
                  completed: true,
                },
                {
                  title: 'Dispatched with Cold-Chain Fleet',
                  time: '4:45 PM',
                  desc: 'Electric refrigerated vehicle dispatched.',
                  completed: true,
                  current: true,
                },
                {
                  title: 'Delivered to Doorstep',
                  time: 'Estimated 6:30 PM',
                  desc: 'Contactless handover with freshness guarantee.',
                  completed: false,
                },
              ]
            ).map((step, idx) => (
              <div key={idx} className="relative pl-6">
                <div
                  className={`absolute -left-[25px] top-0 w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                    step.completed
                      ? 'bg-secondary text-on-secondary border-secondary'
                      : step.current
                        ? 'bg-primary text-on-primary border-primary animate-pulse'
                        : 'bg-surface-container text-outline border-outline'
                  }`}
                >
                  <Icon name={step.completed ? 'check' : 'schedule'} size={16} />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-title-md font-semibold text-primary">{step.title}</span>
                    <span className="text-label-sm text-secondary font-medium bg-surface-container-low px-2 py-0.5 rounded">
                      {step.time}
                    </span>
                  </div>
                  {step.desc && (
                    <p className="text-body-sm text-on-surface-variant mt-1">{step.desc}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Ordered Produce Items */}
        {order.items && order.items.length > 0 && (
          <section className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-surface-container/60 space-y-4">
            <h3 className="font-title-md text-title-md text-primary font-bold">
              Items in this Harvest ({order.items.length})
            </h3>
            <div className="divide-y divide-surface-container">
              {order.items.map((item, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-lg object-cover bg-surface-container shrink-0"
                    />
                    <div>
                      <p className="font-label-md font-semibold text-primary">{item.name}</p>
                      <p className="text-label-sm text-on-surface-variant">
                        Qty: {item.qty} • {item.weight}
                      </p>
                    </div>
                  </div>
                  <span className="font-label-md font-bold text-primary">
                    ₹{item.price * item.qty}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </Container>
  )
}
