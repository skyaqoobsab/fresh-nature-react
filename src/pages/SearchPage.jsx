import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ALL_PRODUCTS, CATEGORIES } from '../data/catalogData'
import { Breadcrumbs, Container, Icon } from '../components/ui'
import { ProductCard } from '../components/shop'

const POPULAR_SEARCH_TAGS = [
  'Organic Apples',
  'Avocado',
  'Almonds',
  'Baby Spinach',
  'Chia Seeds',
  'Virgin Coconut Oil',
]

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') || ''
  const [query, setQuery] = useState(initialQuery)
  const [activeCategory, setActiveCategory] = useState('all')

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    setSearchParams(query ? { q: query } : {})
  }

  const handleChipClick = (tag) => {
    setQuery(tag)
    setSearchParams({ q: tag })
  }

  const searchResults = useMemo(() => {
    const q = (searchParams.get('q') || query).trim().toLowerCase()
    return ALL_PRODUCTS.filter((prod) => {
      if (activeCategory !== 'all' && prod.categorySlug !== activeCategory) {
        return false
      }
      if (!q) return true
      return (
        prod.name.toLowerCase().includes(q) ||
        prod.category.toLowerCase().includes(q) ||
        prod.description.toLowerCase().includes(q) ||
        prod.origin?.toLowerCase().includes(q) ||
        prod.certifications?.some((c) => c.toLowerCase().includes(q))
      )
    })
  }, [searchParams, query, activeCategory])

  return (
    <Container className="py-space-md">
      <Breadcrumbs items={[{ label: 'Search Results' }]} />

      {/* Search Input Bar Section */}
      <section className="bg-surface-container-low rounded-2xl p-6 md:p-8 mb-8 border border-surface-container/60 shadow-sm space-y-4">
        <form onSubmit={handleSearchSubmit} className="relative max-w-3xl">
          <Icon
            name="search"
            size={22}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search fresh fruits, leafy greens, dry fruits, cold-pressed juices..."
            className="w-full bg-surface-container-lowest text-on-surface font-body-md pl-12 pr-28 py-3.5 rounded-full border border-surface-container focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary-container text-on-primary px-5 py-2 rounded-full font-label-md text-label-md font-semibold transition-all"
          >
            Search
          </button>
        </form>

        {/* Popular Tags */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="font-label-md text-label-md text-on-surface-variant flex items-center gap-1">
            <Icon name="local_fire_department" size={18} className="text-on-tertiary-container" />
            Popular:
          </span>
          {POPULAR_SEARCH_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => handleChipClick(tag)}
              className="font-label-sm text-label-sm bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full hover:bg-primary-container hover:text-on-primary transition-colors cursor-pointer"
            >
              {tag}
            </button>
          ))}
          {query && (
            <button
              onClick={() => {
                setQuery('')
                setSearchParams({})
              }}
              className="font-label-sm text-label-sm text-error hover:underline ml-2"
            >
              Clear
            </button>
          )}
        </div>

        {/* Suggested Categories Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-3">
          <button
            onClick={() => setActiveCategory('all')}
            className={`p-3 rounded-xl border text-left transition-all ${
              activeCategory === 'all'
                ? 'bg-primary text-on-primary border-primary'
                : 'bg-surface-container-lowest text-on-surface border-surface-container hover:border-secondary'
            }`}
          >
            <p className="font-title-md text-title-md font-semibold">All Items</p>
            <p className={`text-label-sm ${activeCategory === 'all' ? 'text-primary-fixed-dim' : 'text-on-surface-variant'}`}>
              {ALL_PRODUCTS.length} produce
            </p>
          </button>
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.slug
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.slug)}
                className={`p-3 rounded-xl border text-left transition-all truncate ${
                  isActive
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-container-lowest text-on-surface border-surface-container hover:border-secondary'
                }`}
              >
                <p className="font-title-md text-title-md font-semibold truncate">{cat.name}</p>
                <p className={`text-label-sm ${isActive ? 'text-primary-fixed-dim' : 'text-on-surface-variant'}`}>
                  {cat.count} items
                </p>
              </button>
            )
          })}
        </div>
      </section>

      {/* Results Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-headline-sm text-headline-sm text-primary">
            {query ? `Results for "${query}"` : 'Explore Farm Produce'}
          </h2>
          <p className="text-body-sm text-on-surface-variant">
            Found {searchResults.length} verified organic harvest items
          </p>
        </div>
      </div>

      {/* Results Grid */}
      {searchResults.length === 0 ? (
        <div className="bg-surface-container-lowest rounded-2xl p-12 text-center border border-surface-container/60 space-y-4">
          <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center mx-auto text-outline">
            <Icon name="search_off" size={32} />
          </div>
          <h3 className="font-title-md text-title-md font-semibold text-primary">
            No produce found matching "{query}"
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm mx-auto">
            Try searching for "apples", "almonds", "spinach", or "avocado" to view farm selections.
          </p>
          <button
            onClick={() => {
              setQuery('')
              setSearchParams({})
              setActiveCategory('all')
            }}
            className="bg-primary hover:bg-primary-container text-on-primary px-5 py-2.5 rounded-xl font-label-md text-label-md font-semibold transition-all inline-flex items-center gap-2"
          >
            <Icon name="refresh" size={18} />
            <span>Show All Produce</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-16">
          {searchResults.map((product) => (
            <ProductCard key={product.id} product={product} viewMode="grid" />
          ))}
        </div>
      )}
    </Container>
  )
}
