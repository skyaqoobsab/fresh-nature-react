import { Icon } from '../ui'
import { WHY_CHOOSE_FEATURES } from '../../data/homeData'

/**
 * Section 5: 4-pillar trust features matching Stitch Why Choose Fresh Nature.
 */
export function WhyChooseSection() {
  return (
    <section className="w-full flex flex-col gap-6">
      <div className="text-center max-w-xl mx-auto flex flex-col gap-2">
        <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold">
          Purity Guaranteed
        </span>
        <h2 className="font-headline-md text-headline-md text-primary">
          Why Choose Fresh Nature?
        </h2>
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          We bridge conscious regional farmers and your dining table without intermediaries or
          artificial storage.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {WHY_CHOOSE_FEATURES.map((feature) => (
          <div
            key={feature.id}
            className="bg-surface-container-lowest p-6 rounded-2xl flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl bg-secondary-container flex items-center justify-center text-primary">
              <Icon name={feature.icon} filled className="text-[28px]" />
            </div>
            <h3 className="font-title-md text-title-md font-semibold text-primary">
              {feature.title}
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
