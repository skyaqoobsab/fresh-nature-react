import { useState } from 'react'
import { Breadcrumbs, Container, Icon } from '../components/ui'
import { useStore } from '../context/StoreContext'

const FAQS = [
  {
    q: 'How does the 3-Hour Express Delivery work?',
    a: 'We operate micro cold-chain fulfillment hubs in metro cities. When you place an order, our system coordinates with local greenhouse co-ops and temperature-regulated dispatch bikes to deliver within 180 minutes under 4°C.',
  },
  {
    q: 'Are your fruits and vegetables truly pesticide-free?',
    a: 'Yes, 100%. Every batch undergoes rigorous gas chromatography and residue analysis verified under Jaivik Bharat and India Organic regulations. We never use artificial carbide ripening or wax coatings.',
  },
  {
    q: 'What is your freshness return policy?',
    a: 'We offer a no-questions-asked doorstep refund or instant replacement. If any fruit or vegetable fails your freshness inspection upon delivery, simply notify our delivery courier or message support.',
  },
  {
    q: 'What packaging materials do you use?',
    a: 'All our packaging is plastic-free: 100% compostable unbleached kraft boxes, banana-fiber cushioning, and biodegradable water-resistant cornstarch pouches.',
  },
]

export default function AboutContactPage() {
  const { showToast } = useStore()
  const [formSent, setFormSent] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  const handleContactSubmit = (e) => {
    e.preventDefault()
    setFormSent(true)
    showToast('Your message has been sent to our farm team!')
  }

  return (
    <Container className="py-space-md">
      <Breadcrumbs items={[{ label: 'About Us & Contact' }]} />

      {/* Hero Banner */}
      <section className="bg-surface-container-low rounded-3xl p-8 md:p-12 mb-12 border border-surface-container/60 shadow-sm relative overflow-hidden">
        <div className="absolute -right-12 -bottom-12 w-80 h-80 bg-secondary-fixed/30 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm font-bold">
            <Icon name="spa" size={16} />
            <span>Eat Fresh. Live Healthy.</span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
            Nurturing Earth, Farmers & Families Alike.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            Fresh Nature began with a simple conviction: nutritious, chemical-free food harvested at
            dawn should reach your table in its purest state, while guaranteeing fair, respectful
            incomes for the regenerative farmers who cultivate it.
          </p>
        </div>
      </section>

      {/* 4 Pillars Grid */}
      <section className="mb-14">
        <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
          <span className="font-label-sm font-bold uppercase tracking-wider text-secondary">
            Our Guiding Philosophy
          </span>
          <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
            Why We Are Different
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: 'agriculture',
              title: 'Direct Farmer Co-ops',
              desc: 'Disintermediating middlemen so farmers earn up to 40% higher margins.',
            },
            {
              icon: 'verified',
              title: 'Zero Pesticide Residue',
              desc: 'Rigorous gas chromatography testing ensuring complete purity.',
            },
            {
              icon: 'bolt',
              title: '3-Hour Cold Delivery',
              desc: 'From morning harvest to your doorstep under 4°C micro-climate vans.',
            },
            {
              icon: 'recycling',
              title: 'Plastic-Free Packaging',
              desc: '100% biodegradable kraft boxes and natural fiber protective cushions.',
            },
          ].map((pillar, idx) => (
            <div
              key={idx}
              className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-surface-container/60 space-y-3 hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-secondary-container text-on-secondary-fixed flex items-center justify-center">
                <Icon name={pillar.icon} size={24} />
              </div>
              <h3 className="font-title-md font-bold text-primary">{pillar.title}</h3>
              <p className="text-body-sm text-on-surface-variant">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form & Office Info Split */}
      <section className="bg-surface-container-lowest rounded-3xl p-6 md:p-10 shadow-sm border border-surface-container/60 mb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Contact Form */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="font-label-sm font-bold uppercase tracking-wider text-secondary">
                Get in Touch
              </span>
              <h2 className="font-headline-sm text-headline-sm text-primary font-bold mt-1">
                Have a Question or Harvest Inquiry?
              </h2>
              <p className="text-body-sm text-on-surface-variant mt-1">
                Our farm concierge team responds within 2 hours during harvest hours.
              </p>
            </div>

            {formSent ? (
              <div className="p-6 rounded-2xl bg-secondary-container/40 border border-secondary-container text-center space-y-2">
                <Icon name="check_circle" size={36} className="text-secondary mx-auto" />
                <h3 className="font-title-md font-bold text-primary">Message Received!</h3>
                <p className="text-body-sm text-on-surface-variant">
                  We have dispatched your inquiry to our agronomy support desk.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    className="bg-surface-container-low p-3 rounded-xl border border-surface-container text-body-sm focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    className="bg-surface-container-low p-3 rounded-xl border border-surface-container text-body-sm focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <input
                  type="text"
                  required
                  placeholder="Subject (e.g. Bulk Harvest, Farm Partnership, Delivery Inquiry)"
                  className="w-full bg-surface-container-low p-3 rounded-xl border border-surface-container text-body-sm focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <textarea
                  rows={4}
                  required
                  placeholder="Write your message..."
                  className="w-full bg-surface-container-low p-3 rounded-xl border border-surface-container text-body-sm focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-container text-on-primary px-8 py-3.5 rounded-xl font-label-md font-semibold transition-all inline-flex items-center gap-2"
                >
                  <Icon name="send" size={18} className="text-secondary-fixed" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

          {/* Right: Hub Locations & Phone */}
          <div className="lg:col-span-5 bg-surface-container-low p-6 md:p-8 rounded-2xl border border-surface-container space-y-6">
            <h3 className="font-title-md font-bold text-primary">Farm & Dispatch Hubs</h3>
            <div className="space-y-4 text-body-sm">
              <div className="flex items-start gap-3">
                <Icon name="location_on" size={20} className="text-secondary shrink-0 mt-0.5" />
                <div>
                  <strong className="text-primary block font-semibold">Central Farm Hub:</strong>
                  <p className="text-on-surface-variant">
                    Fresh Nature Organics, Survey #48, Doddaballapur Road, Bengaluru, Karnataka
                    561203
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Icon name="call" size={20} className="text-secondary shrink-0 mt-0.5" />
                <div>
                  <strong className="text-primary block font-semibold">Phone Support:</strong>
                  <p className="text-on-surface-variant">+91 1800-234-567 (Toll Free)</p>
                  <p className="text-on-surface-variant">Mon – Sun: 6:00 AM – 9:00 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Icon name="mail" size={20} className="text-secondary shrink-0 mt-0.5" />
                <div>
                  <strong className="text-primary block font-semibold">Email:</strong>
                  <p className="text-on-surface-variant">care@freshnature.in</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="mb-16 max-w-3xl mx-auto space-y-4">
        <div className="text-center space-y-1 mb-8">
          <span className="font-label-sm font-bold uppercase tracking-wider text-secondary">
            Got Questions?
          </span>
          <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
            Frequently Asked Questions
          </h2>
        </div>

        {FAQS.map((faq, idx) => {
          const isOpen = openFaq === idx
          return (
            <div
              key={idx}
              className="bg-surface-container-lowest rounded-2xl border border-surface-container/60 overflow-hidden shadow-sm transition-all"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(isOpen ? null : idx)}
                className="w-full p-5 text-left font-title-md font-semibold text-primary flex items-center justify-between gap-4"
              >
                <span>{faq.q}</span>
                <Icon
                  name="expand_more"
                  size={20}
                  className={`text-secondary transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-body-sm text-on-surface-variant leading-relaxed border-t border-surface-container/40">
                  {faq.a}
                </div>
              )}
            </div>
          )
        })}
      </section>
    </Container>
  )
}
