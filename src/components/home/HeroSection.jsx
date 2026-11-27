import { Link } from 'react-router-dom'
import { Icon } from '../ui'
import { HERO_DATA } from '../../data/homeData'

/**
 * Section 1: Hero banner matching the Stitch responsive homepage prototype.
 */
export function HeroSection() {
  return (
    <section className="w-full bg-surface-container-low rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-12 lg:p-16 relative overflow-hidden shadow-sm">
      {/* Ambient organic gradient glow */}
      <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-secondary-fixed/40 blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full bg-secondary-container/30 blur-2xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col items-start gap-4 md:gap-6">
          <div className="inline-flex items-center gap-2 bg-secondary-container text-on-secondary-container px-3.5 py-1.5 rounded-full shadow-sm">
            <Icon name="eco" filled className="text-[18px] text-primary" />
            <span className="font-label-sm text-label-sm font-semibold tracking-wide uppercase">
              {HERO_DATA.badge}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="font-display-lg text-headline-md md:text-display-lg text-primary tracking-tight leading-tight">
              {HERO_DATA.titleLine1}
              <br className="hidden sm:inline" />{' '}
              <span className="text-secondary">{HERO_DATA.titleLine2}</span>
            </h1>
            <p className="font-body-lg text-body-md md:text-body-lg text-on-surface-variant max-w-xl">
              {HERO_DATA.subtitle}
            </p>
          </div>

          {/* Call to Actions */}
          <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <Link
              to="/categories"
              className="inline-flex items-center justify-center gap-2 bg-primary-container text-on-primary font-label-lg text-label-lg px-7 py-3.5 rounded-xl hover:bg-primary transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 text-center"
            >
              <span>Shop Now</span>
              <Icon name="arrow_forward" className="text-[20px]" />
            </Link>
            <a
              href="#categories-section"
              className="inline-flex items-center justify-center gap-2 bg-secondary-container/60 hover:bg-secondary-container text-on-secondary-container font-label-lg text-label-lg px-6 py-3.5 rounded-xl transition-all duration-200 text-center"
            >
              <span>Explore Categories</span>
              <Icon name="expand_more" className="text-[20px]" />
            </a>
          </div>

          {/* Trust Stats Banner Row */}
          <div className="w-full pt-4 md:pt-5 mt-2 grid grid-cols-3 gap-2 sm:gap-4 bg-surface-container-lowest/80 backdrop-blur-sm p-4 rounded-xl shadow-sm">
            {HERO_DATA.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center sm:items-start text-center sm:text-left"
              >
                <span
                  className={`font-headline-sm text-[18px] sm:text-headline-sm font-bold whitespace-nowrap ${
                    stat.accent ? 'text-secondary' : 'text-primary'
                  }`}
                >
                  {stat.value}
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Imagery Column */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] lg:aspect-square shadow-xl group">
            <img
              src={HERO_DATA.image}
              alt={HERO_DATA.imageAlt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />

            {/* Floating Express Tag */}
            <div className="absolute bottom-4 left-4 right-4 bg-surface-container-lowest/90 backdrop-blur-md p-3.5 rounded-xl flex items-center justify-between shadow-md">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-secondary-container flex items-center justify-center text-primary shrink-0">
                  <Icon name="electric_bolt" className="text-[24px]" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-md text-label-md font-bold text-primary truncate">
                    {HERO_DATA.harvestTagTitle}
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant truncate">
                    {HERO_DATA.harvestTagSubtitle}
                  </span>
                </div>
              </div>
              <Icon name="verified" className="text-secondary text-[24px] shrink-0" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
