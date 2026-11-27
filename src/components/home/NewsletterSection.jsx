import { useState } from 'react'
import { Icon } from '../ui'

/**
 * Section 7: Join The Fresh Club newsletter subscription card.
 */
export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <section className="w-full bg-surface-container-low rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-12 text-center relative overflow-hidden shadow-sm">
      <div className="max-w-2xl mx-auto flex flex-col items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-secondary-container flex items-center justify-center text-primary shadow-sm">
          <Icon name="mark_email_unread" className="text-[32px]" />
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="font-headline-md text-headline-md text-primary font-bold">
            Join The Fresh Club
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-lg">
            Get an instant ₹100 coupon &amp; weekly chef-curated healthy recipes delivered straight
            to your inbox.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md flex flex-col sm:flex-row items-stretch gap-2.5 pt-2"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            aria-label="Email address"
            className="flex-1 bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant font-body-sm text-body-sm px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
          />
          <button
            type="submit"
            className="bg-primary-container text-on-primary hover:bg-primary font-label-lg text-label-lg px-6 py-3 rounded-xl font-medium transition-all shadow-sm active:scale-95 whitespace-nowrap cursor-pointer"
          >
            Subscribe for ₹100 Off
          </button>
        </form>

        {subscribed && (
          <div className="font-label-md text-label-md text-secondary font-semibold flex items-center gap-1.5">
            <Icon name="check_circle" className="text-[18px]" />
            <span>Welcome to the club! Check your email for your ₹100 coupon.</span>
          </div>
        )}

        <span className="font-label-sm text-label-sm text-on-surface-variant">
          We respect your inbox. Unsubscribe anytime with 1-click.
        </span>
      </div>
    </section>
  )
}
