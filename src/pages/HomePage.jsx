import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CategoryCard,
  HeroSection,
  NewsletterSection,
  ProductCard,
  PromoBanner,
  TestimonialsSection,
  WhyChooseSection,
} from '../components/home'
import { Icon } from '../components/ui'
import {
  BEST_SELLER_FILTERS,
  BEST_SELLER_PRODUCTS,
  HOME_CATEGORIES,
} from '../data/homeData'

/**
 * Fresh Nature responsive homepage faithfully converted from the Google Stitch prototype.
 */
export function HomePage() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProducts =
    activeFilter === 'All'
      ? BEST_SELLER_PRODUCTS
      : BEST_SELLER_PRODUCTS.filter((product) => product.category === activeFilter)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-margin pt-4">
      <div className="flex flex-col w-full gap-space-xl">
        {/* 1. Hero Section */}
        <HeroSection />

        {/* 2. Shop by Category Section */}
        <section id="categories-section" className="w-full flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
                Carefully Curated
              </span>
              <h2 className="font-headline-md text-headline-md text-primary">
                Shop by Category
              </h2>
            </div>
            <Link
              to="/categories"
              className="inline-flex items-center gap-1 font-label-md text-label-md text-secondary hover:text-primary transition-colors font-medium"
            >
              <span>Browse All Produce</span>
              <Icon name="chevron_right" className="text-[18px]" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-5">
            {HOME_CATEGORIES.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>

        {/* 3. Best Sellers Section */}
        <section className="w-full flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
                Daily Favorites
              </span>
              <h2 className="font-headline-md text-headline-md text-primary">
                Best Sellers
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Loved daily by conscious families across 15+ cities
              </p>
            </div>

            {/* Filter Pill Bar */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {BEST_SELLER_FILTERS.map((filter) => {
                const isActive = activeFilter === filter
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`font-label-md text-label-md px-4 py-1.5 rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-primary text-on-primary shadow-sm'
                        : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {filter}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* 4. Promotional First-Order Banner */}
        <PromoBanner />

        {/* 5. Why Choose Fresh Nature */}
        <WhyChooseSection />

        {/* 6. Customer Reviews / Testimonials */}
        <TestimonialsSection />

        {/* 7. Newsletter Subscription (The Fresh Club) */}
        <NewsletterSection />
      </div>
    </div>
  )
}
