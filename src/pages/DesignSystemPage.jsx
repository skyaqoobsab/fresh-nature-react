import { useState } from 'react'
import { Badge, Button, Card, Container, Icon, Input, Section } from '../components/ui'

const COLOR_SWATCHES = [
  { name: 'Primary', token: 'bg-primary text-on-primary', hex: '#093420' },
  { name: 'Primary Container', token: 'bg-primary-container text-on-primary', hex: '#234b35' },
  { name: 'Secondary', token: 'bg-secondary text-on-secondary', hex: '#3b6938' },
  { name: 'Secondary Container', token: 'bg-secondary-container text-on-secondary-container', hex: '#b9edb0' },
  { name: 'Tertiary Container', token: 'bg-tertiary-container text-on-tertiary', hex: '#613b00' },
  { name: 'Accent Orange', token: 'bg-on-tertiary-container text-surface-container-lowest', hex: '#e8a249' },
  { name: 'Surface (Cream)', token: 'bg-surface text-on-surface border border-outline-variant', hex: '#fbf9f0' },
  { name: 'Surface Low', token: 'bg-surface-container-low text-on-surface border border-outline-variant', hex: '#f6f4eb' },
  { name: 'Surface Lowest', token: 'bg-surface-container-lowest text-on-surface border border-outline-variant', hex: '#ffffff' },
  { name: 'Error', token: 'bg-error text-on-error', hex: '#ba1a1a' },
]

const TYPOGRAPHY_SCALE = [
  { label: 'Display Large (48px / Poppins)', sample: 'Eat Fresh. Live Healthy.', cls: 'font-display-lg text-display-lg-mobile md:text-display-lg text-primary' },
  { label: 'Headline Large (36px / Poppins)', sample: 'Organic Harvests Daily', cls: 'font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary' },
  { label: 'Headline Medium (28px / Poppins)', sample: 'Shop by Category', cls: 'font-headline-md text-headline-md text-primary' },
  { label: 'Headline Small (22px / Poppins)', sample: 'Fresh Nature Pantry', cls: 'font-headline-sm text-headline-sm text-primary' },
  { label: 'Title Medium (18px / Poppins)', sample: 'Kashmiri Organic Apples', cls: 'font-title-md text-title-md text-on-surface' },
  { label: 'Body Large (18px / Inter)', sample: 'Handpicked organic produce delivered directly from certified farms.', cls: 'font-body-lg text-body-lg text-on-surface-variant' },
  { label: 'Body Medium (16px / Inter)', sample: 'Crisp, sustainably grown ingredients without synthetic pesticides.', cls: 'font-body-md text-body-md text-on-surface-variant' },
  { label: 'Body Small (14px / Inter)', sample: '500g pack · Harvested at 6:00 AM today', cls: 'font-body-sm text-body-sm text-outline' },
]

/**
 * Phase 1 verification page showcasing the Fresh Nature design tokens,
 * typography, responsive grid, and reusable UI component primitives.
 */
export function DesignSystemPage() {
  const [sampleEmail, setSampleEmail] = useState('')
  const [activeChip, setActiveChip] = useState('All')

  return (
    <Container className="flex flex-col gap-space-xl py-6">
      {/* Phase 1 Banner */}
      <section className="w-full bg-surface-container-low rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-12 relative overflow-hidden shadow-ambient">
        <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-secondary-fixed/40 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col items-start gap-4 max-w-3xl">
          <Badge variant="organic" icon="eco" iconFilled>
            Phase 1 Complete • Design System Foundation
          </Badge>
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary">
            Fresh Nature <span className="text-secondary">Design System</span>
          </h1>
          <p className="font-body-lg text-body-md md:text-body-lg text-on-surface-variant">
            Tailwind CSS v4 theme tokens, Poppins &amp; Inter typography, ambient shadows,
            reusable UI primitives, and the responsive Navbar &amp; Footer from your Google
            Stitch prototypes are now live.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button variant="primary-container" size="lg" rightIcon="arrow_forward" to="/categories">
              Preview Navigation
            </Button>
            <Button variant="secondary" size="lg" leftIcon="palette" href="#tokens">
              Inspect Tokens
            </Button>
          </div>
        </div>
      </section>

      {/* Color Tokens */}
      <Section
        id="tokens"
        eyebrow="DESIGN.md Palette"
        title="Color System"
        subtitle="Botanical forest greens, warm cream surfaces, and harvest accents."
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {COLOR_SWATCHES.map((swatch) => (
            <Card key={swatch.name} padding="sm" hoverable className="flex flex-col gap-3">
              <div className={`w-full h-20 rounded-xl flex items-end p-2.5 ${swatch.token}`}>
                <span className="font-label-sm text-label-sm font-mono">{swatch.hex}</span>
              </div>
              <div>
                <p className="font-label-md text-label-md text-on-surface font-semibold">
                  {swatch.name}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Typography Scale */}
      <Section
        eyebrow="Typography"
        title="Poppins & Inter Type Scale"
        subtitle="Editorial warmth for headings paired with crisp UI legibility."
      >
        <Card className="flex flex-col gap-5">
          {TYPOGRAPHY_SCALE.map((item) => (
            <div
              key={item.label}
              className="flex flex-col gap-1 pb-4 border-b border-on-surface/8 last:border-b-0 last:pb-0"
            >
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">
                {item.label}
              </span>
              <p className={item.cls}>{item.sample}</p>
            </div>
          ))}
        </Card>
      </Section>

      {/* Reusable Components */}
      <Section
        eyebrow="UI Primitives"
        title="Buttons, Badges, Inputs & Cards"
        subtitle="Reusable Phase 1 building blocks ready for all 32 Stitch screens."
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="flex flex-col gap-5">
            <h3 className="font-title-md text-title-md text-primary">Button Variants</h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary" rightIcon="shopping_basket">
                Primary
              </Button>
              <Button variant="primary-container" rightIcon="arrow_forward">
                Container CTA
              </Button>
              <Button variant="secondary" leftIcon="category">
                Secondary
              </Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="tertiary" leftIcon="local_offer">
                Accent
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-on-surface/8">
              <Button size="sm" variant="primary">
                Small Button
              </Button>
              <Button size="md" variant="secondary">
                Medium Button
              </Button>
              <Button size="lg" variant="primary-container">
                Large Button
              </Button>
            </div>
          </Card>

          <Card className="flex flex-col gap-5">
            <h3 className="font-title-md text-title-md text-primary">Badges &amp; Filter Chips</h3>
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="organic" icon="eco" iconFilled>
                100% Certified Organic
              </Badge>
              <Badge variant="promo" icon="local_fire_department">
                20% OFF
              </Badge>
              <Badge variant="primary" icon="verified">
                Farm Direct
              </Badge>
              <Badge variant="surface">Harvest Today</Badge>
              <Badge variant="error">Low Stock</Badge>
              <Badge variant="outline">500g Pack</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-on-surface/8">
              {['All', 'Organic Fruits', 'Vegetables', 'Dry Fruits', 'Superfoods'].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setActiveChip(chip)}
                  className={`px-4 py-1.5 rounded-full font-label-md text-label-md transition-colors cursor-pointer ${
                    activeChip === chip
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>
          </Card>

          <Card className="flex flex-col gap-4">
            <h3 className="font-title-md text-title-md text-primary">Input Fields</h3>
            <Input
              id="demo-email"
              label="Join The Fresh Club"
              type="email"
              leftIcon="mail"
              placeholder="Enter your email address"
              value={sampleEmail}
              onChange={(e) => setSampleEmail(e.target.value)}
            />
            <Input
              id="demo-error"
              label="Error State Example"
              leftIcon="location_on"
              defaultValue="Invalid PIN"
              error="Please enter a valid 6-digit delivery pincode."
            />
          </Card>

          <Card tone="sage" className="flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge variant="primary" size="sm">
                  Responsive Grid Check
                </Badge>
                <h3 className="font-title-md text-title-md text-primary mt-2">
                  Layout &amp; Breakpoints Ready
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Supports mobile (390px) bottom navigation, tablet (768px–1024px) adaptive grid,
                  and desktop (1440px max container) sticky header + 4-column footer.
                </p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-surface-container-lowest flex items-center justify-center text-primary shrink-0 shadow-sm">
                <Icon name="devices" className="text-[24px]" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center pt-2">
              <div className="bg-surface-container-lowest rounded-xl p-2.5">
                <p className="font-label-md text-label-md text-primary font-semibold">Mobile</p>
                <p className="font-label-sm text-label-sm text-outline">390px · 4 cols</p>
              </div>
              <div className="bg-surface-container-lowest rounded-xl p-2.5">
                <p className="font-label-md text-label-md text-primary font-semibold">Tablet</p>
                <p className="font-label-sm text-label-sm text-outline">768px · 8 cols</p>
              </div>
              <div className="bg-surface-container-lowest rounded-xl p-2.5">
                <p className="font-label-md text-label-md text-primary font-semibold">Desktop</p>
                <p className="font-label-sm text-label-sm text-outline">1440px · 12 cols</p>
              </div>
            </div>
          </Card>
        </div>
      </Section>
    </Container>
  )
}
