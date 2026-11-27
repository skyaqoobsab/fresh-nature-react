import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CATEGORIES } from '../data/catalogData'
import { Breadcrumbs, Container, Icon } from '../components/ui'

export default function CategoriesPage() {
  const [filterTag, setFilterTag] = useState('all')
  const [viewMode, setViewMode] = useState('grid')

  const filteredCategories = CATEGORIES.filter((cat) => {
    if (filterTag === 'fresh') {
      return cat.slug === 'fresh-fruits' || cat.slug === 'vegetables'
    }
    if (filterTag === 'pantry') {
      return (
        cat.slug.includes('dry-fruits') ||
        cat.slug === 'healthy-snacks' ||
        cat.slug.includes('seeds') ||
        cat.slug === 'natural-drinks'
      )
    }
    return true
  })

  return (
    <Container className="py-space-md">
      <Breadcrumbs items={[{ label: 'Categories' }]} />

      {/* Hero Banner Header */}
      <section className="bg-surface-container-low rounded-2xl p-6 md:p-8 mb-8 border border-surface-container/60 shadow-sm relative overflow-hidden">
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-secondary-fixed/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-fixed-variant font-label-sm text-label-sm font-semibold">
            <Icon name="verified" size={16} />
            <span>Farm-to-Doorstep Organic Categories</span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
            Shop by Category
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            Browse our hand-curated aisles of certified organic fruits, daily-picked crisp
            vegetables, premium California dry fruits, and wholesome nutrient-packed superfoods.
          </p>

          {/* Filter Pills and View Mode Toggle */}
          <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setFilterTag('all')}
                className={`px-4 py-2 rounded-xl font-label-sm text-label-sm font-medium transition-all ${
                  filterTag === 'all'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
                }`}
              >
                All Departments
              </button>
              <button
                onClick={() => setFilterTag('fresh')}
                className={`px-4 py-2 rounded-xl font-label-sm text-label-sm font-medium transition-all ${
                  filterTag === 'fresh'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Farm Fresh
              </button>
              <button
                onClick={() => setFilterTag('pantry')}
                className={`px-4 py-2 rounded-xl font-label-sm text-label-sm font-medium transition-all ${
                  filterTag === 'pantry'
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Pantry & Superfoods
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface-container text-on-surface-variant font-label-sm text-label-sm font-medium">
                <Icon name="grid_view" size={16} className="text-secondary" />
                <span>{filteredCategories.length} Categories Available</span>
              </div>
              <div className="flex items-center bg-surface-container-low p-1 rounded-xl">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg transition-all ${
                    viewMode === 'grid'
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                  title="Grid View"
                >
                  <Icon name="grid_on" size={18} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded-lg transition-all ${
                    viewMode === 'list'
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                  title="List View"
                >
                  <Icon name="view_agenda" size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Grid or List */}
      <section className="pb-16">
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'space-y-4'
          }
        >
          {filteredCategories.map((category) => {
            if (viewMode === 'list') {
              return (
                <article
                  key={category.id}
                  className="group bg-surface-container-lowest rounded-2xl p-4 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-center gap-5 border border-surface-container/60"
                >
                  <div className="relative w-full sm:w-44 aspect-[4/3] rounded-xl overflow-hidden bg-surface-container shrink-0">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed-variant text-[10px] font-bold">
                      {category.badge}
                    </span>
                  </div>
                  <div className="flex-1 flex flex-col justify-between w-full">
                    <div>
                      <div className="flex items-center justify-between">
                        <h2 className="font-title-md text-title-md text-primary group-hover:text-secondary transition-colors">
                          {category.name}
                        </h2>
                        <span className="font-label-sm text-label-sm bg-surface-container px-2.5 py-0.5 rounded-full text-primary font-medium">
                          {category.count}+ Varieties
                        </span>
                      </div>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1.5 line-clamp-2">
                        {category.description}
                      </p>
                    </div>
                    <div className="pt-3 flex items-center justify-between">
                      <span className="text-label-sm text-secondary font-medium flex items-center gap-1">
                        <Icon name="bolt" size={14} /> 3-Hour Metro Express
                      </span>
                      <Link
                        to={`/category/${category.slug}`}
                        className="inline-flex items-center gap-1.5 font-label-md text-label-md text-primary font-semibold hover:gap-2.5 transition-all"
                      >
                        <span>Explore Produce</span>
                        <Icon name="arrow_forward" size={18} />
                      </Link>
                    </div>
                  </div>
                </article>
              )
            }

            return (
              <article
                key={category.id}
                className="group bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col border border-surface-container/60"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-surface-container">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity"></div>
                  <div className="absolute top-3 left-3">
                    <span className="font-label-sm text-label-sm px-2.5 py-1 rounded-full bg-secondary-container/95 text-on-secondary-fixed-variant font-semibold shadow-sm flex items-center gap-1">
                      <Icon name="eco" size={14} />
                      {category.badge}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <span className="font-label-sm text-label-sm px-2.5 py-1 rounded-full bg-surface-container-lowest/90 text-primary font-semibold shadow-sm">
                      {category.count}+ Varieties
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h2 className="font-title-md text-title-md text-primary group-hover:text-secondary transition-colors font-semibold">
                        {category.name}
                      </h2>
                      <Icon
                        name="arrow_outward"
                        size={18}
                        className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-surface-container/80 flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Daily Harvest
                    </span>
                    <Link
                      to={`/category/${category.slug}`}
                      className="inline-flex items-center gap-1.5 font-label-md text-label-md text-primary font-semibold hover:gap-2.5 transition-all"
                    >
                      <span>Explore</span>
                      <Icon name="arrow_forward" size={18} />
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </Container>
  )
}
