import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Icon } from '../ui'
import { useStore } from '../../context/StoreContext'

/**
 * Reusable product card matching the Stitch Best Sellers 4-column card layout.
 */
export function ProductCard({ product }) {
  const { wishlistIds, toggleWishlist, addToCart } = useStore()
  const [justAdded, setJustAdded] = useState(false)
  const isWishlisted = wishlistIds.includes(product.id)

  const handleAddToCart = () => {
    addToCart(product)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1200)
  }

  return (
    <article className="bg-surface-container-lowest rounded-2xl p-3 sm:p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300 group">
      <div>
        {/* Image Container with badges */}
        <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-surface-container mb-3">
          {product.badge && (
            <span
              className={`absolute top-2 left-2 z-10 font-label-sm text-label-sm font-bold px-2 py-0.5 rounded-md shadow-sm ${
                product.badgeTone === 'secondary'
                  ? 'bg-secondary text-on-secondary'
                  : 'bg-on-tertiary-container text-surface-container-lowest'
              }`}
            >
              {product.badge}
            </span>
          )}
          <button
            type="button"
            aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            aria-pressed={isWishlisted}
            onClick={() => toggleWishlist(product.id)}
            className={`absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-surface-container-lowest/85 backdrop-blur-sm flex items-center justify-center transition-colors cursor-pointer ${
              isWishlisted
                ? 'text-error'
                : 'text-on-surface-variant hover:text-error'
            }`}
          >
            <Icon name="favorite" filled={isWishlisted} className="text-[18px]" />
          </button>
          <Link to={`/product/${product.id}`} className="block w-full h-full">
            <img
              src={product.image}
              alt={product.alt}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </Link>
        </div>

        {/* Product Metadata */}
        <div className="flex items-center justify-between gap-1.5 text-on-surface-variant font-label-sm text-[11px] sm:text-label-sm mb-1">
          <span className="truncate">{product.weight}</span>
          <span className="flex items-center text-on-tertiary-container font-semibold shrink-0 whitespace-nowrap">
            <Icon name="star" filled className="text-[14px] sm:text-[15px] mr-0.5" />
            {product.rating}
            <span className="hidden sm:inline ml-1">({product.reviews})</span>
          </span>
        </div>

        <h3 className="font-title-md text-[15px] sm:text-body-md leading-snug font-semibold text-primary line-clamp-2 sm:line-clamp-1 mb-1">
          <Link to={`/product/${product.id}`} className="hover:text-secondary transition-colors">
            {product.name}
          </Link>
        </h3>
        <p className="font-body-sm text-label-sm text-on-surface-variant line-clamp-1 mb-3">
          {product.description}
        </p>
      </div>

      <div>
        <div className="flex items-baseline gap-2 mb-3">
          <span className="font-headline-sm text-headline-sm text-primary font-bold">
            ₹{product.price}
          </span>
          {product.mrp && (
            <span className="font-body-sm text-label-sm text-on-surface-variant line-through">
              ₹{product.mrp}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          className={`w-full font-label-md text-label-md py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-colors shadow-sm active:scale-95 cursor-pointer ${
            justAdded
              ? 'bg-secondary text-on-secondary'
              : 'bg-primary-container text-on-primary hover:bg-primary'
          }`}
        >
          <Icon name={justAdded ? 'check' : 'shopping_cart'} className="text-[18px]" />
          <span className="font-medium">{justAdded ? 'Added!' : 'Add to Cart'}</span>
        </button>
      </div>
    </article>
  )
}
