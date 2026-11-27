import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ALL_PRODUCTS } from '../data/catalogData'
import { useStore } from '../context/StoreContext'
import { Breadcrumbs, Container, Icon } from '../components/ui'
import { ProductCard } from '../components/shop'

export default function ProductDetailsPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { addToCart, toggleWishlist, isInWishlist, showToast } = useStore()

  // Find product by slug or id, fallback to first item
  const product =
    ALL_PRODUCTS.find((p) => p.slug === slug || p.id === slug) || ALL_PRODUCTS[0]

  const [activeImage, setActiveImage] = useState(product.gallery?.[0] || product.image)
  const [selectedPackSize, setSelectedPackSize] = useState(
    product.packSizes?.[0] || product.weight || '1 unit',
  )
  const [qty, setQty] = useState(1)
  const [pincode, setPincode] = useState('')
  const [pincodeStatus, setPincodeStatus] = useState(null)
  const [newReviewText, setNewReviewText] = useState('')
  const [newReviewRating, setNewReviewRating] = useState(5)

  const isWishlisted = isInWishlist(product.id)

  // Related products
  const relatedProducts = ALL_PRODUCTS.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id,
  ).slice(0, 4)

  const handlePincodeCheck = (e) => {
    e.preventDefault()
    if (!pincode || pincode.length !== 6) {
      setPincodeStatus({
        valid: false,
        msg: 'Please enter a valid 6-digit postal code',
      })
      return
    }
    setPincodeStatus({
      valid: true,
      msg: `Express 3-Hour Delivery available for PIN ${pincode}! (Order by 4 PM)`,
    })
  }

  const handleBuyNow = () => {
    addToCart(product, qty, selectedPackSize)
    navigate('/checkout')
  }

  const handleReviewSubmit = (e) => {
    e.preventDefault()
    if (!newReviewText.trim()) return
    showToast('Thank you! Your review has been submitted for moderation.')
    setNewReviewText('')
  }

  return (
    <Container className="py-space-md">
      <Breadcrumbs
        items={[
          { label: 'Shop', to: '/categories' },
          { label: product.category, to: `/category/${product.categorySlug}` },
          { label: product.name },
        ]}
      />

      {/* Product Hero Section */}
      <section className="bg-surface-container-lowest rounded-2xl p-6 md:p-10 shadow-sm border border-surface-container/60 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-surface-container-low border border-surface-container">
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-300"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-sm text-label-sm font-bold shadow-sm">
                  {product.badge}
                </span>
              )}
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`absolute top-4 right-4 w-11 h-11 rounded-full backdrop-blur flex items-center justify-center transition-all shadow-md ${
                  isWishlisted
                    ? 'bg-surface-bright text-error'
                    : 'bg-surface-container-lowest/90 text-outline hover:text-error'
                }`}
                title="Add to Wishlist"
              >
                <Icon name="favorite" size={22} filled={isWishlisted} />
              </button>
            </div>

            {/* Thumbnail Pills */}
            {product.gallery && product.gallery.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto py-1">
                {product.gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`w-20 h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                      activeImage === imgUrl
                        ? 'border-primary ring-2 ring-primary/20 scale-105'
                        : 'border-surface-container opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Info & Purchase Controls */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-primary font-label-sm text-label-sm font-semibold">
                  {product.category}
                </span>
                {product.harvestDate && (
                  <span className="text-secondary text-label-sm font-medium flex items-center gap-1">
                    <Icon name="nest_clock_farsight_analog" size={15} />
                    Harvested: {product.harvestDate}
                  </span>
                )}
              </div>

              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
                {product.name}
              </h1>

              <div className="flex items-center gap-3 pt-1">
                <div className="flex items-center gap-1 bg-surface-container-low px-2 py-1 rounded-md text-on-surface font-semibold text-label-md">
                  <Icon name="star" size={16} className="text-on-tertiary-container" filled />
                  <span>{product.rating}</span>
                </div>
                <span className="text-on-surface-variant text-label-md">
                  {product.reviewsCount || 412} verified customer reviews
                </span>
                <span className="text-outline">·</span>
                <span className="text-secondary font-medium text-label-md">
                  {product.origin || 'Certified Organic Farm'}
                </span>
              </div>
            </div>

            {/* Price block */}
            <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container/60 flex items-baseline gap-4">
              <span className="font-headline-lg text-headline-lg font-bold text-primary">
                ₹{product.price}
              </span>
              {product.mrp && (
                <span className="font-body-lg text-body-lg text-outline line-through">
                  MRP ₹{product.mrp}
                </span>
              )}
              {product.mrp && (
                <span className="ml-auto text-label-md font-bold text-secondary bg-secondary-container px-2.5 py-1 rounded-full">
                  Save ₹{product.mrp - product.price} (
                  {Math.round(((product.mrp - product.price) / product.mrp) * 100)}% OFF)
                </span>
              )}
            </div>

            {/* Pack Size Pills */}
            <div className="space-y-2">
              <label className="block font-label-md text-label-md text-on-surface font-semibold">
                Select Pack Size:
              </label>
              <div className="flex flex-wrap gap-2.5">
                {(product.packSizes || [product.weight]).map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedPackSize(size)}
                    className={`px-4 py-2 rounded-xl font-label-md text-label-md font-semibold transition-all cursor-pointer ${
                      selectedPackSize === size
                        ? 'bg-primary text-on-primary shadow-sm'
                        : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector & In-Stock indicator */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-1">
              <div className="flex items-center bg-surface-container rounded-full p-1 border border-surface-container-high">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-lowest transition-colors"
                >
                  <Icon name="remove" size={18} />
                </button>
                <span className="w-12 text-center font-label-lg text-label-lg font-bold text-on-surface">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container-lowest transition-colors"
                >
                  <Icon name="add" size={18} />
                </button>
              </div>

              <div className="flex items-center gap-2 text-secondary font-label-md text-label-md">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse"></span>
                <span>In Stock • Ready for 3-Hour Delivery</span>
              </div>
            </div>

            {/* Action Buttons: Add to Cart & Buy Now */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => addToCart(product, qty, selectedPackSize)}
                className="bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg font-semibold py-3.5 px-6 rounded-xl shadow-md flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
              >
                <Icon name="shopping_bag" size={20} className="text-secondary-fixed" />
                <span>Add to Cart (₹{product.price * qty})</span>
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                className="bg-secondary-container hover:bg-secondary-fixed text-on-secondary-fixed-variant font-label-lg text-label-lg font-semibold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
              >
                <Icon name="bolt" size={20} />
                <span>Buy Now</span>
              </button>
            </div>

            {/* Delivery Pincode Checker */}
            <div className="p-4 rounded-xl bg-surface-container-low border border-surface-container space-y-2">
              <label className="font-label-md text-label-md text-on-surface font-semibold flex items-center gap-1.5">
                <Icon name="location_on" size={18} className="text-primary" />
                Check Delivery Availability
              </label>
              <form onSubmit={handlePincodeCheck} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter 6-digit PIN Code"
                  className="flex-1 bg-surface-container-lowest text-on-surface font-body-sm px-4 py-2 rounded-lg border border-surface-container focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-primary text-on-primary font-label-md font-semibold hover:bg-primary-container transition-colors"
                >
                  Verify
                </button>
              </form>
              {pincodeStatus && (
                <p
                  className={`text-body-sm flex items-center gap-1.5 pt-1 font-medium ${
                    pincodeStatus.valid ? 'text-secondary' : 'text-error'
                  }`}
                >
                  <Icon name={pincodeStatus.valid ? 'local_shipping' : 'error'} size={16} />
                  {pincodeStatus.msg}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Description & Farm Story Split Card */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
        <div className="lg:col-span-7 bg-surface-container-lowest p-6 md:p-8 rounded-2xl shadow-sm border border-surface-container/60 space-y-4">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
            01 / Farm-to-Table Story
          </span>
          <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
            Product Description
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            {product.description}
          </p>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            Every harvest item from Fresh Nature is cultivated adhering to natural zero-budget
            farming methods, avoiding harmful organophosphate pesticides, artificial waxes, or
            chemical accelerators. Delivered unblemished with freshness sealed.
          </p>
        </div>

        <div className="lg:col-span-5 bg-secondary-container/30 p-6 md:p-8 rounded-2xl border border-secondary-container/50 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-secondary-fixed-variant font-semibold">
              02 / Verified Organic Standards
            </span>
            <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
              Certifications & Guarantee
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              100% Pesticide-Residue Free. Inspected with gas chromatography batch tests before
              packaging.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            {(product.certifications || ['Jaivik Bharat', 'India Organic', 'Non-GMO']).map(
              (cert) => (
                <span
                  key={cert}
                  className="px-3 py-1 rounded-full bg-surface-container-lowest text-primary font-label-sm text-label-sm font-semibold shadow-sm flex items-center gap-1"
                >
                  <Icon name="check_circle" size={14} className="text-secondary" />
                  {cert}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Nutrition Information Grid */}
      {product.nutrition && (
        <section className="bg-surface-container-lowest p-6 md:p-8 rounded-2xl shadow-sm border border-surface-container/60 mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-6">
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
                03 / Nourishment Profile
              </span>
              <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                Nutritional Breakdown
              </h2>
            </div>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              Values per 100g standard portion
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {Object.entries(product.nutrition).map(([key, val]) => (
              <div key={key} className="p-4 rounded-xl bg-surface-container-low border border-surface-container/50">
                <span className="font-label-sm text-label-sm text-on-surface-variant capitalize">
                  {key.replace(/([A-Z])/g, ' $1')}
                </span>
                <p className="font-headline-sm text-headline-sm text-primary font-bold mt-1">
                  {val}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Reviews & Ratings Section */}
      <section className="bg-surface-container-lowest p-6 md:p-8 rounded-2xl shadow-sm border border-surface-container/60 mb-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-surface-container">
          <div>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
              04 / Community Feedback
            </span>
            <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
              Customer Reviews ({product.reviewsCount || 412})
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center text-on-tertiary-container">
              {[1, 2, 3, 4, 5].map((i) => (
                <Icon key={i} name="star" size={20} filled />
              ))}
            </div>
            <span className="font-title-md font-bold text-primary">{product.rating} out of 5</span>
          </div>
        </div>

        {/* Add Review Form */}
        <form onSubmit={handleReviewSubmit} className="pt-6 space-y-4 max-w-xl">
          <label className="block font-label-md text-label-md font-semibold text-on-surface">
            Write a verified review
          </label>
          <div className="flex items-center gap-1 text-on-tertiary-container cursor-pointer">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setNewReviewRating(star)}
                className="hover:scale-110 transition-transform"
              >
                <Icon name="star" size={24} filled={star <= newReviewRating} />
              </button>
            ))}
          </div>
          <textarea
            rows={3}
            value={newReviewText}
            onChange={(e) => setNewReviewText(e.target.value)}
            placeholder="Share your taste, crispness, or delivery experience..."
            className="w-full bg-surface-container-low text-on-surface p-3 rounded-xl border border-surface-container focus:outline-none focus:ring-1 focus:ring-primary font-body-sm"
          />
          <button
            type="submit"
            className="bg-primary hover:bg-primary-container text-on-primary px-5 py-2.5 rounded-xl font-label-md font-semibold transition-all"
          >
            Submit Review
          </button>
        </form>
      </section>

      {/* Related Products Carousel */}
      {relatedProducts.length > 0 && (
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
                Pair & Complement
              </span>
              <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                You May Also Harvest
              </h2>
            </div>
            <Link
              to={`/category/${product.categorySlug}`}
              className="font-label-md text-label-md font-semibold text-primary hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <Icon name="arrow_forward" size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((relProd) => (
              <ProductCard key={relProd.id} product={relProd} viewMode="grid" />
            ))}
          </div>
        </section>
      )}
    </Container>
  )
}
