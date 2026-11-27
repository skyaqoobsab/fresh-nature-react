import { Icon } from '../ui'

export default function FilterSidebar({
  categories = [],
  selectedCategory,
  onSelectCategory,
  maxPrice,
  setMaxPrice,
  minRating,
  setMinRating,
  onlyInStock,
  setOnlyInStock,
  onlyOrganic,
  setOnlyOrganic,
  onReset,
}) {
  return (
    <aside className="space-y-space-md">
      <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-space-md border border-surface-container/60">
        {/* Header */}
        <div className="flex items-center justify-between pb-space-sm border-b border-surface-container">
          <div className="flex items-center gap-2">
            <Icon name="tune" size={20} className="text-primary" />
            <span className="font-title-md text-title-md text-primary font-semibold">
              Filter Produce
            </span>
          </div>
          <button
            onClick={onReset}
            className="font-label-sm text-label-sm text-secondary hover:text-primary font-semibold underline"
          >
            Reset
          </button>
        </div>

        {/* 1. Categories Accordion */}
        <details className="group" open>
          <summary className="flex items-center justify-between cursor-pointer list-none select-none py-1.5 font-label-lg text-label-lg font-semibold text-on-surface">
            <span>Category</span>
            <Icon
              name="expand_more"
              size={20}
              className="text-outline transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="pt-2 space-y-1 font-body-sm text-body-sm">
            <button
              onClick={() => onSelectCategory('all')}
              className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg transition-colors text-left ${
                selectedCategory === 'all'
                  ? 'bg-surface-container-low text-primary font-semibold'
                  : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
              }`}
            >
              <span>All Categories</span>
            </button>
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.slug
              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.slug)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg transition-colors text-left ${
                    isActive
                      ? 'bg-surface-container-low text-primary font-semibold'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>}
                    {cat.name}
                  </span>
                  <span className="font-label-sm text-label-sm bg-surface-container px-2 py-0.5 rounded-full text-primary">
                    {cat.count}
                  </span>
                </button>
              )
            })}
          </div>
        </details>

        <div className="h-[1px] bg-surface-container"></div>

        {/* 2. Price Range */}
        <details className="group" open>
          <summary className="flex items-center justify-between cursor-pointer list-none select-none py-1.5 font-label-lg text-label-lg font-semibold text-on-surface">
            <span>Price Range</span>
            <Icon
              name="expand_more"
              size={20}
              className="text-outline transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="pt-space-sm space-y-space-sm">
            <div className="flex items-center justify-between text-label-sm font-label-sm text-on-surface-variant">
              <span>₹0</span>
              <span className="font-semibold text-primary">Up to ₹{maxPrice}</span>
              <span>₹500</span>
            </div>
            <input
              type="range"
              min="50"
              max="500"
              step="25"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-primary cursor-pointer h-1.5 bg-surface-container rounded-lg"
            />
          </div>
        </details>

        <div className="h-[1px] bg-surface-container"></div>

        {/* 3. Rating */}
        <details className="group" open>
          <summary className="flex items-center justify-between cursor-pointer list-none select-none py-1.5 font-label-lg text-label-lg font-semibold text-on-surface">
            <span>Customer Rating</span>
            <Icon
              name="expand_more"
              size={20}
              className="text-outline transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="pt-2 space-y-2 font-body-sm text-body-sm">
            {[4.5, 4.0, 3.5].map((rating) => (
              <label
                key={rating}
                className="flex items-center justify-between cursor-pointer select-none"
              >
                <div className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="rating_filter"
                    checked={minRating === rating}
                    onChange={() => setMinRating(rating)}
                    className="accent-primary cursor-pointer"
                  />
                  <span className="flex items-center gap-1 font-medium text-on-surface">
                    <Icon
                      name="star"
                      size={16}
                      className="text-on-tertiary-container"
                      filled
                    />
                    {rating} & above
                  </span>
                </div>
              </label>
            ))}
          </div>
        </details>

        <div className="h-[1px] bg-surface-container"></div>

        {/* 4. Certifications & Availability */}
        <div className="space-y-2.5">
          <span className="block font-label-lg text-label-lg font-semibold text-on-surface mb-2">
            Certifications & Availability
          </span>
          <label className="flex items-center justify-between cursor-pointer p-2 rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors">
            <span className="font-label-md text-label-md font-medium text-on-surface">
              100% Organic Certified
            </span>
            <input
              type="checkbox"
              checked={onlyOrganic}
              onChange={(e) => setOnlyOrganic(e.target.checked)}
              className="w-4 h-4 rounded text-primary accent-primary cursor-pointer"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer p-2 rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors">
            <span className="font-label-md text-label-md font-medium text-on-surface">
              In Stock Only
            </span>
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => setOnlyInStock(e.target.checked)}
              className="w-4 h-4 rounded text-primary accent-primary cursor-pointer"
            />
          </label>
        </div>
      </div>
    </aside>
  )
}
