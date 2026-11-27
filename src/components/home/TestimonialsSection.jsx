import { Icon } from '../ui'
import { TESTIMONIALS } from '../../data/homeData'

const FIVE_STARS = [1, 2, 3, 4, 5]

/**
 * Section 6: Customer testimonials & rating trust seal matching Stitch prototype.
 */
export function TestimonialsSection() {
  return (
    <section className="w-full flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
            Real Stories
          </span>
          <h2 className="font-headline-md text-headline-md text-primary">
            Loved by Our Community
          </h2>
        </div>

        {/* Trust Rating Seal */}
        <div className="flex items-center gap-2 bg-surface-container px-3.5 py-1.5 rounded-full self-start sm:self-auto">
          <div className="flex text-on-tertiary-container">
            {FIVE_STARS.map((star) => (
              <Icon key={star} name="star" filled className="text-[18px]" />
            ))}
          </div>
          <span className="font-label-sm text-label-sm font-semibold text-on-surface">
            4.9 / 5.0 (15,000+ Reviews)
          </span>
        </div>
      </div>

      {/* 3 Testimonial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {TESTIMONIALS.map((review) => (
          <div
            key={review.id}
            className="bg-surface-container-lowest p-6 rounded-2xl flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col gap-3">
              <div className="flex text-on-tertiary-container">
                {FIVE_STARS.map((star) => (
                  <Icon key={star} name="star" filled className="text-[16px]" />
                ))}
              </div>
              <p className="font-body-md text-body-sm text-on-surface leading-relaxed">
                {review.quote}
              </p>
            </div>

            <div className="flex items-center gap-3 pt-4 mt-2">
              <div className="w-10 h-10 rounded-full bg-secondary-container text-primary font-bold flex items-center justify-center font-label-md shrink-0">
                {review.initials}
              </div>
              <div className="flex flex-col">
                <span className="font-title-md text-label-lg font-semibold text-primary">
                  {review.name}
                </span>
                <span className="font-label-sm text-label-sm text-secondary flex items-center gap-1">
                  <Icon name="verified" className="text-[14px]" />
                  {review.meta}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
