import { useMemo, useState } from 'react'
import { useParams, useLocation } from 'react-router-dom'
import { ALL_PRODUCTS, CATEGORIES } from '../data/catalogData'
import { Breadcrumbs, Container, Icon } from '../components/ui'
import { FilterSidebar, ProductCard } from '../components/shop'
import { useStore } from '../context/StoreContext'

const normalizeSlug = (s) => {
  if (!s) return 'all'
  if (s === 'dry-fruits-nuts' || s === 'dry-fruits-and-nuts') return 'dry-fruits-nuts'
  if (s === 'seeds-superfoods' || s === 'seeds-and-superfoods') return 'seeds-superfoods'
  return s
}

export default function ProductListingPage() {
  const { slug } = useParams()
  const location = useLocation()
  const { showToast } = useStore()

  const isOffersRoute = location.pathname.startsWith('/offers')

  const [selectedCategory, setSelectedCategory] = useState(
    isOffersRoute ? 'all' : normalizeSlug(slug),
  )
  const [maxPrice, setMaxPrice] = useState(1000)
  const [minRating, setMinRating] = useState(0)
  const [onlyOrganic, setOnlyOrganic] = useState(false)
  const [onlyInStock, setOnlyInStock] = useState(false)
  const [sortBy, setSortBy] = useState(isOffersRoute ? 'discount' : 'popular')
  const [viewMode, setViewMode] = useState('grid')
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)

  const copyCode = (code) => {
    navigator.clipboard?.writeText(code)
    showToast(`Coupon code ${code} copied! Apply at checkout.`)
  }

  // Determine current category metadata
  const currentCategoryObj = CATEGORIES.find(
    (c) => c.slug === selectedCategory,
  )

  const activeCategoryTitle = isOffersRoute
    ? 'Harvest Offers & Deals'
    : currentCategoryObj
      ? currentCategoryObj.name
      : 'All Organic Produce'

  const activeCategoryDesc = isOffersRoute
    ? 'Special discounts up to 25% OFF on certified organic fruits, seasonal harvests, pantry staples, and cold-pressed elixirs. Combine with coupon FRESH20 for extra savings!'
    : currentCategoryObj
      ? currentCategoryObj.description
      : 'Hand-picked orchard fresh fruits, heirloom vegetables, dry fruits & nuts, and natural pantry essentials direct from verified organic farms.'

  // Filter products
  const filteredProducts = useMemo(() => {
    return ALL_PRODUCTS.filter((prod) => {
      // Offers route filter: only items with discounts or offers
      if (isOffersRoute) {
        const hasDiscount =
          (prod.mrp && prod.mrp > prod.price) ||
          prod.badge?.includes('OFF') ||
          (prod.discountPercent && prod.discountPercent > 0)
        if (!hasDiscount) return false
      }

      // Category filter
      if (selectedCategory !== 'all') {
        const normCat = normalizeSlug(prod.categorySlug)
        const normSelected = normalizeSlug(selectedCategory)
        if (normCat !== normSelected) return false
      }

      // Price filter
      if (prod.price > maxPrice) return false

      // Rating filter
      if (minRating > 0 && prod.rating < minRating) return false

      // In stock
      if (onlyInStock && !prod.inStock) return false

      // Organic
      if (
        onlyOrganic &&
        !prod.certifications?.some((c) => c.toLowerCase().includes('organic'))
      ) {
        return false
      }

      return true
    }).sort((a, b) => {
      if (sortBy === 'discount') {
        const discA = a.mrp ? Math.round(((a.mrp - a.price) / a.mrp) * 100) : 0
        const discB = b.mrp ? Math.round(((b.mrp - b.price) / b.mrp) * 100) : 0
        return discB - discA
      }
      if (sortBy === 'price-low') return a.price - b.price
      if (sortBy === 'price-high') return b.price - a.price
      if (sortBy === 'rating') return b.rating - a.rating
      return b.reviewsCount - a.reviewsCount
    })
  }, [isOffersRoute, selectedCategory, maxPrice, minRating, onlyInStock, onlyOrganic, sortBy])

  const handleResetFilters = () => {
    setSelectedCategory(isOffersRoute ? 'all' : normalizeSlug(slug))
    setMaxPrice(1000)
    setMinRating(0)
    setOnlyOrganic(false)
    setOnlyInStock(false)
    setSortBy(isOffersRoute ? 'discount' : 'popular')
  }

  return (
    <Container className="py-space-md">
      <Breadcrumbs
        items={[
          { label: isOffersRoute ? 'Offers & Deals' : 'Shop', to: '/categories' },
          ...(!isOffersRoute && currentCategoryObj ? [{ label: activeCategoryTitle }] : []),
        ]}
      />

      {/* Header Banner */}
      <section className="bg-surface-container-low rounded-2xl p-6 md:p-8 mb-8 border border-surface-container/60 shadow-sm relative overflow-hidden">
        <div className="absolute -right-8 -bottom-10 w-72 h-72 bg-secondary-fixed/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-4xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-sm text-label-sm font-semibold">
              <Icon name={isOffersRoute ? 'local_fire_department' : 'verified'} size={16} />
              {isOffersRoute ? 'Harvest Clearance & Value Deals' : 'Certified 100% Organic • Farm Harvested'}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant font-label-sm text-[11px] font-medium">
              <Icon name="bolt" size={13} className="text-secondary" />
              3-Hour Metro Express
            </span>
          </div>

          <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
            {activeCategoryTitle}
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl leading-relaxed">
            {activeCategoryDesc}
          </p>

          {/* Coupon Codes Cards for /offers */}
          {isOffersRoute && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-surface-container-lowest border border-secondary/40 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-label-sm uppercase font-bold text-secondary">Flat 20% OFF</span>
                  <p className="font-headline-sm font-bold text-primary">FRESH20</p>
                  <p className="text-body-sm text-on-surface-variant text-[12px]">On orders above ₹499</p>
                </div>
                <button
                  type="button"
                  onClick={() => copyCode('FRESH20')}
                  className="px-3.5 py-2 rounded-lg bg-secondary-container hover:bg-secondary hover:text-on-secondary text-primary font-label-sm font-bold transition-all flex items-center gap-1.5"
                >
                  <Icon name="content_copy" size={16} />
                  <span>Copy</span>
                </button>
              </div>

              <div className="p-4 rounded-xl bg-surface-container-lowest border border-secondary/40 shadow-sm flex items-center justify-between">
                <div>
                  <span className="text-label-sm uppercase font-bold text-secondary">Extra 10% OFF</span>
                  <p className="font-headline-sm font-bold text-primary">ORGANIC10</p>
                  <p className="text-body-sm text-on-surface-variant text-[12px]">All fresh fruits & veggies</p>
                </div>
                <button
                  type="button"
                  onClick={() => copyCode('ORGANIC10')}
                  className="px-3.5 py-2 rounded-lg bg-secondary-container hover:bg-secondary hover:text-on-secondary text-primary font-label-sm font-bold transition-all flex items-center gap-1.5"
                >
                  <Icon name="content_copy" size={16} />
                  <span>Copy</span>
                </button>
              </div>
            </div>
          )}

          {/* Active Filter Summary Bar */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label-sm text-label-sm text-outline font-medium mr-1">
                Active:
              </span>
              {selectedCategory !== 'all' && (
                <button
                  onClick={() => setSelectedCategory('all')}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm hover:bg-primary transition-colors"
                >
                  <span>{currentCategoryObj?.name || selectedCategory}</span>
                  <Icon name="close" size={14} />
                </button>
              )}
              {maxPrice < 1000 && (
                <button
                  onClick={() => setMaxPrice(1000)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-highest text-on-surface font-label-sm text-label-sm"
                >
                  <span>Under ₹{maxPrice}</span>
                  <Icon name="close" size={14} className="text-outline" />
                </button>
              )}
              {minRating > 0 && (
                <button
                  onClick={() => setMinRating(0)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-highest text-on-surface font-label-sm text-label-sm"
                >
                  <span>{minRating}★ & Above</span>
                  <Icon name="close" size={14} className="text-outline" />
                </button>
              )}
              {(maxPrice < 1000 || minRating > 0 || selectedCategory !== 'all') && (
                <button
                  onClick={handleResetFilters}
                  className="font-label-sm text-label-sm text-error font-semibold hover:underline px-2 py-1 transition-colors"
                >
                  Clear All
                </button>
              )}
            </div>
            <span className="font-label-md text-label-md font-semibold text-secondary">
              Showing {filteredProducts.length} discounted produce items
            </span>
          </div>
        </div>
      </section>

      {/* Main 2-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pb-16">
        {/* Desktop Filter Sidebar */}
        <div className="hidden lg:block lg:col-span-3 sticky top-44">
          <FilterSidebar
            categories={CATEGORIES}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            minRating={minRating}
            setMinRating={setMinRating}
            onlyInStock={onlyInStock}
            setOnlyInStock={setOnlyInStock}
            onlyOrganic={onlyOrganic}
            setOnlyOrganic={setOnlyOrganic}
            onReset={handleResetFilters}
          />
        </div>

        {/* Product Grid Area */}
        <div className="lg:col-span-9 space-y-5">
          {/* Controls Bar: Mobile filter button, sort dropdown, grid/list view */}
          <div className="bg-surface-container-lowest p-3 rounded-xl shadow-sm border border-surface-container/60 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container-low font-label-sm text-label-sm font-semibold text-primary"
            >
              <Icon name="tune" size={18} />
              <span>Filters ({filteredProducts.length})</span>
            </button>

            <div className="flex items-center gap-3 ml-auto">
              {/* Sort By */}
              <div className="flex items-center gap-2">
                <span className="font-label-sm text-label-sm text-on-surface-variant hidden sm:inline">
                  Sort:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-surface-container-low text-on-surface font-label-sm text-label-sm rounded-lg px-3 py-2 border border-surface-container focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                >
                  {isOffersRoute && <option value="discount">Highest Discount</option>}
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>

              {/* View Toggle */}
              <div className="flex items-center bg-surface-container-low p-1 rounded-lg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-md transition-all ${
                    viewMode === 'grid'
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-outline hover:text-on-surface'
                  }`}
                  title="Grid View"
                >
                  <Icon name="grid_view" size={18} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-md transition-all ${
                    viewMode === 'list'
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-outline hover:text-on-surface'
                  }`}
                  title="List View"
                >
                  <Icon name="view_list" size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Product Items */}
          {filteredProducts.length === 0 ? (
            <div className="bg-surface-container-lowest rounded-2xl p-12 text-center border border-surface-container/60 space-y-4">
              <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center mx-auto text-outline">
                <Icon name="search_off" size={32} />
              </div>
              <h3 className="font-title-md text-title-md font-semibold text-primary">
                No matching produce found
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm mx-auto">
                Try widening your price filter or selecting another department to view produce.
              </p>
              <button
                onClick={handleResetFilters}
                className="bg-primary hover:bg-primary-container text-on-primary px-5 py-2.5 rounded-xl font-label-md text-label-md font-semibold transition-all inline-flex items-center gap-2"
              >
                <Icon name="refresh" size={18} />
                <span>Reset All Filters</span>
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} viewMode="grid" />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} viewMode="list" />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Drawer Filter Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-primary/40 backdrop-blur-sm"
            onClick={() => setMobileFilterOpen(false)}
          ></div>
          <div className="relative ml-auto w-full max-w-xs bg-surface-container-lowest h-full overflow-y-auto p-5 shadow-2xl z-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-surface-container">
                <span className="font-title-md text-title-md text-primary font-semibold">
                  Filters
                </span>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 rounded-full hover:bg-surface-container text-outline"
                >
                  <Icon name="close" size={20} />
                </button>
              </div>
              <div className="pt-4">
                <FilterSidebar
                  categories={CATEGORIES}
                  selectedCategory={selectedCategory}
                  onSelectCategory={(cat) => {
                    setSelectedCategory(cat)
                    setMobileFilterOpen(false)
                  }}
                  maxPrice={maxPrice}
                  setMaxPrice={setMaxPrice}
                  minRating={minRating}
                  setMinRating={setMinRating}
                  onlyInStock={onlyInStock}
                  setOnlyInStock={setOnlyInStock}
                  onlyOrganic={onlyOrganic}
                  setOnlyOrganic={setOnlyOrganic}
                  onReset={handleResetFilters}
                />
              </div>
            </div>
            <div className="pt-6 border-t border-surface-container">
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full bg-primary text-on-primary py-3 rounded-xl font-label-md text-label-md font-semibold"
              >
                Show {filteredProducts.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </Container>
  )
}
