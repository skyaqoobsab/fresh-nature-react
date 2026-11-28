import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { Breadcrumbs, Container, Icon } from '../components/ui'

export default function CheckoutPage() {
  const navigate = useNavigate()
  const {
    cartItems,
    addresses,
    selectedAddressId,
    setSelectedAddressId,
    addAddress,
    subtotal,
    deliveryFee,
    discountAmount,
    gstAmount,
    totalAmount,
    createOrder,
  } = useStore()

  // Checkout Step: 1 = Address & Delivery, 2 = Payment Method
  const [step, setStep] = useState(1)
  const [deliverySlot, setDeliverySlot] = useState('express')
  const [paymentMethod, setPaymentMethod] = useState('upi')
  const [showNewAddressForm, setShowNewAddressForm] = useState(false)

  // Redirect if cart is empty
  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/cart')
    }
  }, [cartItems.length, navigate])

  // New Address form state
  const [formData, setFormData] = useState({
    name: 'Aarav Sharma',
    phone: '+91 98765 43210',
    type: 'Home',
    street: '',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    landmark: '',
  })

  const handleAddNewAddress = (e) => {
    e.preventDefault()
    if (!formData.street || !formData.pincode) return
    const id = addAddress(formData)
    setSelectedAddressId(id)
    setShowNewAddressForm(false)
  }

  const handlePlaceOrder = () => {
    const paymentLabel =
      paymentMethod === 'upi'
        ? 'UPI / Google Pay (Instant)'
        : paymentMethod === 'card'
          ? 'Credit / Debit Card'
          : paymentMethod === 'netbanking'
            ? 'Net Banking'
            : 'Cash on Delivery (COD)'

    const newOrder = createOrder(paymentLabel)
    navigate('/order-confirmation', { state: { orderId: newOrder.id } })
  }

  if (cartItems.length === 0) {
    return null
  }

  return (
    <Container className="py-space-md">
      <Breadcrumbs
        items={[
          { label: 'Cart', to: '/cart' },
          { label: 'Checkout' },
        ]}
      />

      {/* Stepper Header */}
      <div className="max-w-3xl mx-auto mb-10">
        <div className="flex items-center justify-between relative">
          <div className="flex flex-col items-center gap-1 z-10">
            <div className="w-10 h-10 rounded-full bg-secondary text-on-secondary flex items-center justify-center font-bold">
              <Icon name="check" size={20} />
            </div>
            <span className="font-label-sm font-semibold text-primary">Cart</span>
          </div>

          <div
            className={`flex-1 h-1 mx-2 transition-all ${
              step >= 1 ? 'bg-secondary' : 'bg-surface-container'
            }`}
          ></div>

          <div className="flex flex-col items-center gap-1 z-10">
            <button
              onClick={() => setStep(1)}
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                step >= 1
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container text-on-surface-variant'
              }`}
            >
              2
            </button>
            <span className="font-label-sm font-semibold text-primary">Delivery</span>
          </div>

          <div
            className={`flex-1 h-1 mx-2 transition-all ${
              step >= 2 ? 'bg-primary' : 'bg-surface-container'
            }`}
          ></div>

          <div className="flex flex-col items-center gap-1 z-10">
            <button
              onClick={() => setStep(2)}
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                step === 2
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container text-on-surface-variant'
              }`}
            >
              3
            </button>
            <span className="font-label-sm font-semibold text-on-surface-variant">Payment</span>
          </div>
        </div>
      </div>

      {/* Main 2-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-16">
        {/* Left Column: Flow Content */}
        <div className="lg:col-span-8 space-y-6">
          {step === 1 ? (
            /* STEP 1: DELIVERY ADDRESS & SLOTS */
            <div className="space-y-6">
              {/* Address Selection */}
              <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-surface-container/60 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-surface-container">
                  <h2 className="font-title-md text-title-md text-primary font-bold flex items-center gap-2">
                    <Icon name="location_on" size={22} className="text-secondary" />
                    <span>Select Delivery Address</span>
                  </h2>
                  <button
                    onClick={() => setShowNewAddressForm(!showNewAddressForm)}
                    className="text-secondary hover:text-primary font-label-md font-semibold flex items-center gap-1 text-label-md"
                  >
                    <Icon name={showNewAddressForm ? 'close' : 'add'} size={18} />
                    <span>{showNewAddressForm ? 'Cancel' : '+ Add Address'}</span>
                  </button>
                </div>

                {/* New Address Form */}
                {showNewAddressForm && (
                  <form
                    onSubmit={handleAddNewAddress}
                    className="p-5 rounded-xl bg-surface-container-low border border-surface-container space-y-3"
                  >
                    <span className="font-title-md font-semibold text-primary block">
                      New Delivery Location
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Recipient Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="bg-surface-container-lowest p-2.5 rounded-lg border border-surface-container text-body-sm"
                      />
                      <input
                        type="text"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                        className="bg-surface-container-lowest p-2.5 rounded-lg border border-surface-container text-body-sm"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Flat, House no., Building, Apartment, Street"
                      value={formData.street}
                      onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                      required
                      className="w-full bg-surface-container-lowest p-2.5 rounded-lg border border-surface-container text-body-sm"
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        placeholder="Pincode"
                        value={formData.pincode}
                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                        required
                        className="bg-surface-container-lowest p-2.5 rounded-lg border border-surface-container text-body-sm"
                      />
                      <input
                        type="text"
                        placeholder="City"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        required
                        className="bg-surface-container-lowest p-2.5 rounded-lg border border-surface-container text-body-sm"
                      />
                      <input
                        type="text"
                        placeholder="Landmark"
                        value={formData.landmark}
                        onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                        className="bg-surface-container-lowest p-2.5 rounded-lg border border-surface-container text-body-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      className="bg-primary hover:bg-primary-container text-on-primary px-5 py-2.5 rounded-xl font-label-md font-semibold transition-all"
                    >
                      Save & Use This Address
                    </button>
                  </form>
                )}

                {/* Saved Address Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map((addr) => {
                    const isSelected = selectedAddressId === addr.id
                    return (
                      <div
                        key={addr.id}
                        onClick={() => setSelectedAddressId(addr.id)}
                        className={`p-4 rounded-xl border cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-secondary-container/20 border-secondary ring-2 ring-secondary/20 shadow-sm'
                            : 'bg-surface-container-low border-surface-container hover:border-secondary'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-label-md font-bold text-primary flex items-center gap-1.5">
                            <span
                              className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                isSelected ? 'border-secondary' : 'border-outline'
                              }`}
                            >
                              {isSelected && <span className="w-2 h-2 rounded-full bg-secondary"></span>}
                            </span>
                            {addr.name}
                          </span>
                          <span className="font-label-sm text-[11px] bg-surface-container px-2 py-0.5 rounded-full font-medium text-primary">
                            {addr.type}
                          </span>
                        </div>
                        <p className="text-body-sm text-on-surface-variant line-clamp-2">
                          {addr.street}, {addr.city} - {addr.pincode}
                        </p>
                        <p className="text-label-sm text-secondary font-medium mt-2">
                          Ph: {addr.phone}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Express Delivery Slot Picker */}
              <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-surface-container/60 space-y-4">
                <h3 className="font-title-md text-title-md text-primary font-bold flex items-center gap-2">
                  <Icon name="schedule" size={22} className="text-secondary" />
                  <span>Choose Delivery Slot</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    {
                      id: 'express',
                      title: 'Express 3-Hour',
                      desc: 'Arriving in next 2 to 3 hours',
                      tag: 'RECOMMENDED',
                    },
                    {
                      id: 'morning',
                      title: 'Tomorrow Morning',
                      desc: '7:00 AM – 10:00 AM (Cold Packed)',
                      tag: 'FRESH HARVEST',
                    },
                    {
                      id: 'evening',
                      title: 'Tomorrow Evening',
                      desc: '5:00 PM – 8:00 PM',
                      tag: 'CONVENIENT',
                    },
                  ].map((slot) => (
                    <div
                      key={slot.id}
                      onClick={() => setDeliverySlot(slot.id)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        deliverySlot === slot.id
                          ? 'bg-secondary-container/20 border-secondary ring-2 ring-secondary/20'
                          : 'bg-surface-container-low border-surface-container'
                      }`}
                    >
                      <span className="font-label-sm text-[10px] font-bold text-secondary bg-secondary-container px-2 py-0.5 rounded-full">
                        {slot.tag}
                      </span>
                      <p className="font-label-md font-bold text-primary mt-2">{slot.title}</p>
                      <p className="text-body-sm text-on-surface-variant text-[13px] mt-0.5">
                        {slot.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setStep(2)}
                    className="w-full sm:w-auto bg-primary hover:bg-primary-container text-on-primary px-8 py-3.5 rounded-xl font-label-md font-semibold transition-all inline-flex items-center justify-center gap-2"
                  >
                    <span>Proceed to Payment</span>
                    <Icon name="arrow_forward" size={18} />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* STEP 2: PAYMENT METHOD */
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-surface-container/60 space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-surface-container">
                <h2 className="font-title-md text-title-md text-primary font-bold flex items-center gap-2">
                  <Icon name="account_balance_wallet" size={22} className="text-secondary" />
                  <span>Choose Payment Method</span>
                </h2>
                <button
                  onClick={() => setStep(1)}
                  className="text-label-md font-semibold text-secondary hover:underline"
                >
                  Edit Address
                </button>
              </div>

              {/* Payment Methods Accordion / Cards */}
              <div className="space-y-3">
                {[
                  {
                    id: 'upi',
                    title: 'UPI (Google Pay / PhonePe / Paytm / BHIM)',
                    desc: 'Fastest 0-fee checkout. Instant order harvest approval.',
                    icon: 'qr_code_2',
                  },
                  {
                    id: 'card',
                    title: 'Credit / Debit Cards',
                    desc: 'Visa, MasterCard, RuPay & American Express accepted.',
                    icon: 'credit_card',
                  },
                  {
                    id: 'netbanking',
                    title: 'Net Banking',
                    desc: 'All major Indian retail & corporate banks.',
                    icon: 'account_balance',
                  },
                  {
                    id: 'cod',
                    title: 'Cash on Delivery (COD)',
                    desc: 'Pay cash or scan QR at doorstep upon harvest arrival.',
                    icon: 'payments',
                  },
                ].map((pm) => {
                  const isSelected = paymentMethod === pm.id
                  return (
                    <div
                      key={pm.id}
                      onClick={() => setPaymentMethod(pm.id)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all flex items-start gap-4 ${
                        isSelected
                          ? 'bg-secondary-container/20 border-secondary ring-2 ring-secondary/20 shadow-sm'
                          : 'bg-surface-container-low border-surface-container hover:border-secondary'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 shrink-0 ${
                          isSelected ? 'border-secondary' : 'border-outline'
                        }`}
                      >
                        {isSelected && <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <Icon name={pm.icon} size={20} className="text-primary" />
                          <span className="font-title-md text-title-md font-semibold text-primary">
                            {pm.title}
                          </span>
                        </div>
                        <p className="text-body-sm text-on-surface-variant mt-1">{pm.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Place Order CTA */}
              <div className="pt-4 border-t border-surface-container space-y-3">
                <button
                  onClick={handlePlaceOrder}
                  className="w-full bg-primary hover:bg-primary-container text-on-primary py-4 px-6 rounded-xl font-headline-sm text-headline-sm font-bold flex items-center justify-center gap-2 transition-all shadow-lg active:scale-[0.98]"
                >
                  <Icon name="lock" size={20} className="text-secondary-fixed" />
                  <span>Place Order • ₹{totalAmount}</span>
                </button>
                <p className="text-center text-label-sm text-outline">
                  By clicking Place Order you agree to Fresh Nature's Farm-Fresh Guarantee & Terms.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Order Summary Preview */}
        <div className="lg:col-span-4 bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-surface-container/60 space-y-4">
          <h3 className="font-title-md text-title-md text-primary font-bold pb-2 border-b border-surface-container">
            Order Review ({cartItems.length} items)
          </h3>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-lg object-cover bg-surface-container shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-label-md font-semibold text-on-surface truncate">{item.name}</p>
                  <p className="text-label-sm text-on-surface-variant">
                    {item.qty} × ₹{item.price} ({item.weight})
                  </p>
                </div>
                <span className="font-label-md font-bold text-primary">
                  ₹{item.price * item.qty}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-surface-container space-y-2 text-body-sm">
            <div className="flex justify-between text-on-surface-variant">
              <span>Items Subtotal</span>
              <span className="text-on-surface font-semibold">₹{subtotal}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-secondary font-medium">
                <span>Discount</span>
                <span>-₹{discountAmount}</span>
              </div>
            )}
            <div className="flex justify-between text-on-surface-variant">
              <span>Delivery Fee</span>
              <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
            </div>
            <div className="flex justify-between text-on-surface-variant">
              <span>Taxes (5% GST)</span>
              <span>₹{gstAmount}</span>
            </div>
            <div className="pt-2 border-t border-surface-container flex justify-between font-headline-sm font-bold text-primary">
              <span>Total</span>
              <span>₹{totalAmount}</span>
            </div>
          </div>
        </div>
      </div>
    </Container>
  )
}
