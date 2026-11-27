import { Link } from 'react-router-dom'
import { useStore } from '../../context/StoreContext'
import { Icon } from '../ui'

export default function ProductCard({ product, viewMode = 'grid' }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore()
  const isWishlisted = isInWishlist(product.id)

  if (viewMode === 'list') {
    return (
      <article className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row gap-4 items-center justify-between group border border-surface-container/60">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <Link
            to={`/product/${product.slug || product.id}`}
            className="relative w-28 h-28 rounded-lg overflow-hidden bg-surface-container-low shrink-0 block"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {product.badge && (
              <span className="absolute top-1 left-1 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed-variant text-[10px] font-bold">
                {product.badge}
              </span>
            )}
          </Link>
          <div className="space-y-1">
            <span className="text-label-sm text-outline font-medium">{product.weight}</span>
            <Link
              to={`/product/${product.slug || product.id}`}
              className="font-title-md text-title-md font-semibold text-on-surface hover:text-secondary block transition-colors"
            >
              {product.name}
            </Link>
            <p className="text-body-sm text-on-surface-variant line-clamp-1">{product.description}</p>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 text-on-surface font-semibold bg-surface-container-low px-1.5 py-0.5 rounded text-label-sm">
                <Icon name="star" size={13} className="text-on-tertiary-container" filled />
                {product.rating}
              </span>
              <span className="text-outline text-label-sm">({product.reviewsCount || product.reviews || 80} reviews)</span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between sm:flex-col sm:items-end gap-3 w-full sm:w-auto shrink-0">
          <div className="flex items-baseline gap-2">
            <span className="text-headline-sm font-bold text-primary">₹{product.price}</span>
            {product.mrp && (
              <span className="text-body-sm text-outline line-through">₹{product.mrp}</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors border ${
                isWishlisted
                  ? 'bg-tertiary-fixed text-primary border-tertiary-fixed'
                  : 'bg-surface-container-low text-outline hover:text-error border-surface-container'
              }`}
            >
              <Icon name="favorite" size={18} filled={isWishlisted} />
            </button>
            <button
              onClick={() => addToCart(product, 1)}
              className="bg-primary hover:bg-primary-container text-on-primary px-4 py-2 rounded-lg font-label-md text-label-md font-medium flex items-center gap-2 transition-all shadow-sm"
            >
              <Icon name="shopping_bag" size={18} className="text-secondary-fixed" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden border border-surface-container/60">
      <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-surface-container-low mb-space-sm">
        <Link to={`/product/${product.slug || product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>
        {product.badge && (
          <span
            className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full font-label-sm text-[11px] font-bold shadow-sm ${
              product.badgeTone === 'secondary'
                ? 'bg-secondary-container text-on-secondary-fixed-variant'
                : 'bg-on-tertiary-container text-surface-bright'
            }`}
          >
            {product.badge}
          </span>
        )}
        <button
          onClick={(e) => {
            e.preventDefault()
            toggleWishlist(product.id)
          }}
          aria-label="Add to wishlist"
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full backdrop-blur flex items-center justify-center transition-all shadow-sm ${
            isWishlisted
              ? 'bg-surface-bright text-error'
              : 'bg-surface-container-lowest/90 text-outline hover:text-error'
          }`}
        >
          <Icon name="favorite" size={18} filled={isWishlisted} />
        </button>
      </div>

      <div className="space-y-1 mb-space-md">
        <div className="flex items-center justify-between text-label-sm font-label-sm">
          <span className="text-outline font-medium truncate">{product.weight}</span>
          <span className="flex items-center gap-1 text-on-surface font-semibold bg-surface-container-low px-1.5 py-0.5 rounded shrink-0">
            <Icon name="star" size={14} className="text-on-tertiary-container" filled />
            {product.rating}
            <span className="text-outline font-normal hidden sm:inline">
              ({product.reviewsCount || product.reviews || 80})
            </span>
          </span>
        </div>
        <Link
          to={`/product/${product.slug || product.id}`}
          className="font-title-md text-title-md font-semibold text-on-surface line-clamp-1 group-hover:text-secondary transition-colors block"
          title={product.name}
        >
          {product.name}
        </Link>
        <p className="font-label-sm text-label-sm text-secondary font-medium truncate">
          {product.origin || 'Fresh Nature Certified Farm'}
        </p>
        <div className="pt-1 flex items-baseline gap-2">
          <span className="font-headline-sm text-headline-sm font-bold text-primary">
            ₹{product.price}
          </span>
          {product.mrp && (
            <span className="font-body-sm text-body-sm text-outline line-through">
              ₹{product.mrp}
            </span>
          )}
        </div>
      </div>

      <button
        onClick={() => addToCart(product, 1)}
        className="w-full bg-primary hover:bg-primary-container text-on-primary py-2.5 px-space-md rounded-lg font-label-md text-label-md font-medium flex items-center justify-center gap-2 transition-all shadow-sm active:scale-[0.98]"
      >
        <Icon name="shopping_bag" size={18} className="text-secondary-fixed" />
        <span>Add to Cart</span>
      </button>
    </article>
  )
}
