import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { ALL_PRODUCTS } from '../data/catalogData'
import { Breadcrumbs, Container, Icon } from '../components/ui'

export default function WishlistPage() {
  const { wishlistIds, toggleWishlist, addToCart, showToast } = useStore()

  const wishlistedProducts = ALL_PRODUCTS.filter((p) => wishlistIds.includes(p.id))

  const handleMoveAllToCart = () => {
    wishlistedProducts.forEach((p) => addToCart(p, 1))
    showToast(`Moved ${wishlistedProducts.length} items to your Cart!`)
  }

  if (wishlistedProducts.length === 0) {
    return (
      <Container className="py-12">
        <Breadcrumbs items={[{ label: 'My Wishlist' }]} />
        <div className="bg-surface-container-lowest rounded-2xl p-12 text-center max-w-lg mx-auto shadow-sm border border-surface-container/60 space-y-5 my-8">
          <div className="w-20 h-20 rounded-full bg-surface-container-low flex items-center justify-center mx-auto text-outline">
            <Icon name="favorite" size={40} />
          </div>
          <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
            Your Wishlist is Empty
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Save your favorite organic apples, dry fruits, and cold-pressed elixirs to harvest them
            anytime.
          </p>
          <Link
            to="/categories"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-container text-on-primary px-6 py-3 rounded-xl font-label-md font-semibold transition-all shadow-sm"
          >
            <Icon name="eco" size={18} className="text-secondary-fixed" />
            <span>Discover Organic Produce</span>
          </Link>
        </div>
      </Container>
    )
  }

  return (
    <Container className="py-space-md">
      <Breadcrumbs items={[{ label: 'My Wishlist' }]} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
            My Wishlist ({wishlistedProducts.length})
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1">
            Your handpicked organic favorites, harvested fresh when you order.
          </p>
        </div>
        <button
          onClick={handleMoveAllToCart}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-on-primary hover:bg-primary-container transition-all shadow-sm font-label-md font-semibold shrink-0"
        >
          <Icon name="shopping_bag" size={20} className="text-secondary-fixed" />
          <span>Move All to Cart</span>
        </button>
      </div>

      {/* Wishlist Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-16">
        {wishlistedProducts.map((product) => (
          <article
            key={product.id}
            className="group bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between border border-surface-container/60 relative"
          >
            <div className="relative aspect-square w-full bg-surface-container overflow-hidden">
              <Link to={`/product/${product.slug || product.id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </Link>
              {product.badge && (
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed-variant text-[11px] font-bold shadow-sm">
                  {product.badge}
                </span>
              )}
              <button
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/90 backdrop-blur flex items-center justify-center text-error hover:scale-110 transition-all shadow-sm"
                title="Remove from Wishlist"
              >
                <Icon name="favorite" size={20} filled />
              </button>
            </div>

            <div className="p-5 flex flex-col flex-1 justify-between gap-3">
              <div>
                <span className="font-label-sm text-label-sm text-secondary font-semibold uppercase tracking-wider block">
                  {product.category}
                </span>
                <Link
                  to={`/product/${product.slug || product.id}`}
                  className="font-title-md text-title-md text-primary font-semibold hover:text-secondary transition-colors line-clamp-1 block mt-1"
                >
                  {product.name}
                </Link>
                <span className="text-body-sm text-on-surface-variant block mt-0.5">
                  {product.weight}
                </span>
              </div>

              <div className="pt-2 flex items-baseline gap-2">
                <span className="font-headline-sm font-bold text-primary">₹{product.price}</span>
                {product.mrp && (
                  <span className="font-body-sm text-outline line-through">₹{product.mrp}</span>
                )}
              </div>

              <button
                onClick={() => addToCart(product, 1)}
                className="w-full bg-primary hover:bg-primary-container text-on-primary py-2.5 px-4 rounded-xl font-label-md font-semibold flex items-center justify-center gap-2 transition-all shadow-sm active:scale-[0.98]"
              >
                <Icon name="shopping_bag" size={18} className="text-secondary-fixed" />
                <span>Move to Cart</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </Container>
  )
}
