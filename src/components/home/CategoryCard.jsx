import { Link } from 'react-router-dom'

/**
 * Reusable category tile matching the Stitch Shop by Category grid.
 */
export function CategoryCard({ category }) {
  return (
    <Link
      to={category.to}
      className="group bg-surface-container-lowest hover:bg-surface-container-low p-3.5 sm:p-4 rounded-2xl flex flex-col items-center text-center transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1"
    >
      <div className="w-full aspect-square rounded-xl overflow-hidden mb-3 bg-surface-container">
        <img
          src={category.image}
          alt={category.alt}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <h3 className="font-title-md text-body-md font-semibold text-primary group-hover:text-secondary transition-colors">
        {category.name}
      </h3>
      <span className="font-label-sm text-label-sm text-on-surface-variant">
        {category.countLabel}
      </span>
    </Link>
  )
}
