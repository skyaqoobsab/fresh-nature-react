import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { Breadcrumbs, Container, Icon } from '../components/ui'

export default function CartPage() {
  const navigate = useNavigate()
  const {
    cartItems,
    updateQty,
    removeFromCart,
    clearCart,
    subtotal,
    deliveryFee,
    couponCode,
    couponDiscountPercent,
    discountAmount,
    gstAmount,
    totalAmount,
    applyCoupon,
    removeCoupon,
    toggleWishlist,
  } = useStore()

  const [inputCoupon, setInputCoupon] = useState('')
  const [couponMsg, setCouponMsg] = useState(null)

  const handleApplyCoupon = (e) => {
    e.preventDefault()
    if (!inputCoupon.trim()) return
    const res = applyCoupon(inputCoupon)
    setCouponMsg(res)
  }

  // Free delivery progress calculation (Target: ₹499)
  const freeDeliveryTarget = 499
  const progressPercent = Math.min(100, Math.round((subtotal / freeDeliveryTarget) * 100))
  const amountToFree = Math.max(0, freeDeliveryTarget - subtotal)

  if (cartItems.length === 0) {
    return (
      <Container className="py-12">
        <Breadcrumbs items={[{ label: 'Shopping Cart' }]} />
        <div className="bg-surface-container-lowest rounded-2xl p-12 text-center max-w-lg mx-auto shadow-sm border border-surface-container/60 space-y-5 my-8">
          <div className="w-20 h-20 rounded-full bg-surface-container-low flex items-center justify-center mx-auto text-outline">
            <Icon name="shopping_basket" size={40} />
          </div>
          <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
            Your Cart is Fresh & Empty
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Explore our handpicked organic fruits, crisp farm vegetables, and nourishing pantry
            essentials.
          </p>
          <Link
            to="/categories"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-container text-on-primary px-6 py-3 rounded-xl font-label-md font-semibold transition-all shadow-sm"
          >
            <Icon name="storefront" size={18} className="text-secondary-fixed" />
            <span>Explore Fresh Harvest</span>
          </Link>
        </div>
      </Container>
    )
  }

  return (
    <Container className="py-space-md">
      <Breadcrumbs items={[{ label: 'Shopping Cart' }]} />

      <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold mb-6">
        Shopping Cart ({cartItems.length} items)
      </h1>

      {/* Free Delivery Banner */}
      <section className="bg-surface-container-low rounded-2xl p-5 mb-8 border border-surface-container/60 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 font-label-lg text-label-lg text-primary">
            <Icon name="local_shipping" size={22} className="text-secondary" />
            {amountToFree === 0 ? (
              <span className="font-semibold text-secondary flex items-center gap-1">
                <Icon name="check_circle" size={18} />
                You unlocked Free Express 3-Hour Delivery!
              </span>
            ) : (
              <span>
                Add <strong className="text-primary font-bold">₹{amountToFree} more</strong> to unlock{' '}
                <strong className="text-secondary font-bold">Free Express Delivery</strong>!
              </span>
            )}
          </div>
          <span className="text-label-md text-on-surface-variant">
            ₹{subtotal} / ₹{freeDeliveryTarget} target
          </span>
        </div>
        <div className="w-full bg-surface-container-highest h-2.5 rounded-full overflow-hidden flex">
          <div
            className="bg-secondary h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </section>

      {/* 2-Column Cart Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-16">
        {/* Left Column: Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-surface-container/60 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-surface-container">
              <span className="font-title-md text-title-md text-primary font-semibold">
                Farm Fresh Selections
              </span>
              <button
                onClick={clearCart}
                className="text-on-surface-variant hover:text-error text-label-md font-medium flex items-center gap-1 transition-colors"
              >
                <Icon name="delete_sweep" size={18} />
                <span>Clear All</span>
              </button>
            </div>

            {cartItems.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-surface-container-low/50 hover:bg-surface-container-low transition-all border border-surface-container/60 flex flex-col sm:flex-row items-center gap-4"
              >
                <Link
                  to={`/product/${item.slug || item.id}`}
                  className="w-24 h-24 rounded-xl overflow-hidden bg-surface-container shrink-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 w-full space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                    <div>
                      <Link
                        to={`/product/${item.slug || item.id}`}
                        className="font-title-md text-title-md font-semibold text-on-surface hover:text-secondary block leading-snug"
                      >
                        {item.name}
                      </Link>
                      <p className="text-body-sm text-on-surface-variant">{item.weight}</p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="font-headline-sm text-headline-sm font-bold text-primary">
                        ₹{item.price * item.qty}
                      </p>
                      {item.mrp && (
                        <p className="text-label-sm text-outline line-through">
                          ₹{item.mrp * item.qty}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
                    {/* Stepper */}
                    <div className="flex items-center bg-surface-container rounded-lg p-1 border border-surface-container-high">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        className="w-7 h-7 rounded flex items-center justify-center text-on-surface hover:bg-surface-container-lowest transition-colors"
                      >
                        <Icon name="remove" size={16} />
                      </button>
                      <span className="w-8 text-center font-label-md font-bold text-primary">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        className="w-7 h-7 rounded flex items-center justify-center text-on-surface hover:bg-surface-container-lowest transition-colors"
                      >
                        <Icon name="add" size={16} />
                      </button>
                    </div>

                    {/* Move to Wishlist / Remove */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => {
                          toggleWishlist(item.id)
                          removeFromCart(item.id)
                        }}
                        className="text-label-sm font-medium text-on-surface-variant hover:text-primary flex items-center gap-1"
                      >
                        <Icon name="favorite" size={16} />
                        <span>Save for Later</span>
                      </button>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-label-sm font-medium text-on-surface-variant hover:text-error flex items-center gap-1"
                      >
                        <Icon name="delete" size={16} />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Order Summary & Coupon Card */}
        <div className="lg:col-span-4 space-y-5">
          {/* Coupon Code Section */}
          <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-surface-container/60 space-y-3">
            <span className="font-label-md font-semibold text-on-surface flex items-center gap-1.5">
              <Icon name="sell" size={18} className="text-secondary" />
              Apply Promo Code
            </span>
            {couponCode ? (
              <div className="flex items-center justify-between p-3 rounded-xl bg-secondary-container/40 border border-secondary-container">
                <div>
                  <span className="font-label-md font-bold text-primary">{couponCode}</span>
                  <p className="text-label-sm text-secondary font-medium">
                    {couponDiscountPercent}% Discount Applied
                  </p>
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-error font-label-sm font-semibold hover:underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={inputCoupon}
                  onChange={(e) => setInputCoupon(e.target.value)}
                  placeholder="Try FRESH20"
                  className="flex-1 bg-surface-container-low text-on-surface font-body-sm px-3.5 py-2.5 rounded-xl border border-surface-container uppercase focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-container text-on-primary px-4 py-2.5 rounded-xl font-label-md font-semibold transition-colors"
                >
                  Apply
                </button>
              </form>
            )}
            {couponMsg && !couponCode && (
              <p className="text-label-sm text-error font-medium">{couponMsg.message}</p>
            )}
          </div>

          {/* Bill Summary Card */}
          <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-surface-container/60 space-y-4">
            <h2 className="font-title-md text-title-md text-primary font-bold pb-2 border-b border-surface-container">
              Harvest Order Summary
            </h2>

            <div className="space-y-2.5 font-body-sm text-body-sm">
              <div className="flex items-center justify-between text-on-surface-variant">
                <span>Produce Subtotal</span>
                <span className="text-on-surface font-semibold">₹{subtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex items-center justify-between text-secondary font-medium">
                  <span>Coupon Discount ({couponDiscountPercent}%)</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-on-surface-variant">
                <span>Express 3-Hour Delivery</span>
                <span>
                  {deliveryFee === 0 ? (
                    <span className="text-secondary font-semibold">FREE</span>
                  ) : (
                    `₹${deliveryFee}`
                  )}
                </span>
              </div>
              <div className="flex items-center justify-between text-on-surface-variant">
                <span>Estimated Taxes & Packaging (5% GST)</span>
                <span>₹{gstAmount}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-surface-container flex items-baseline justify-between">
              <div>
                <span className="font-title-md font-bold text-primary block">Total Payable</span>
                <span className="text-label-sm text-on-surface-variant">Inclusive of all taxes</span>
              </div>
              <span className="font-headline-lg font-bold text-primary">₹{totalAmount}</span>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-primary hover:bg-primary-container text-on-primary py-3.5 px-6 rounded-xl font-label-lg text-label-lg font-semibold flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.98]"
            >
              <Icon name="lock" size={18} className="text-secondary-fixed" />
              <span>Proceed to Checkout</span>
            </button>

            <div className="flex items-center justify-center gap-4 pt-2 text-label-sm text-outline">
              <span className="flex items-center gap-1">
                <Icon name="verified_user" size={15} /> 100% Safe Checkout
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Icon name="eco" size={15} /> Eco-Packaging
              </span>
            </div>
          </div>
        </div>
      </div>
    </Container>
  )
}
