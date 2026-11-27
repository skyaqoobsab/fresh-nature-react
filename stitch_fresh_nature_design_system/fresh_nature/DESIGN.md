---
name: Fresh Nature
colors:
  surface: '#fbf9f0'
  surface-dim: '#dcdad1'
  surface-bright: '#fbf9f0'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f4eb'
  surface-container: '#f0eee5'
  surface-container-high: '#eae8df'
  surface-container-highest: '#e4e3da'
  on-surface: '#1b1c17'
  on-surface-variant: '#414943'
  inverse-surface: '#30312b'
  inverse-on-surface: '#f3f1e8'
  outline: '#717972'
  outline-variant: '#c1c8c1'
  surface-tint: '#3e674f'
  primary: '#093420'
  on-primary: '#ffffff'
  primary-container: '#234b35'
  on-primary-container: '#8fba9e'
  inverse-primary: '#a5d1b3'
  secondary: '#3b6938'
  on-secondary: '#ffffff'
  secondary-container: '#b9edb0'
  on-secondary-container: '#3f6d3c'
  tertiary: '#432700'
  on-tertiary: '#ffffff'
  tertiary-container: '#613b00'
  on-tertiary-container: '#e8a249'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c0edcf'
  primary-fixed-dim: '#a5d1b3'
  on-primary-fixed: '#002111'
  on-primary-fixed-variant: '#274f38'
  secondary-fixed: '#bcf0b3'
  secondary-fixed-dim: '#a1d498'
  on-secondary-fixed: '#002203'
  on-secondary-fixed-variant: '#235023'
  tertiary-fixed: '#ffddb9'
  tertiary-fixed-dim: '#ffb962'
  on-tertiary-fixed: '#2b1700'
  on-tertiary-fixed-variant: '#663e00'
  background: '#fbf9f0'
  on-background: '#1b1c17'
  surface-variant: '#e4e3da'
typography:
  display-lg:
    fontFamily: Poppins
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Poppins
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-lg:
    fontFamily: Poppins
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Poppins
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Poppins
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Poppins
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
  title-md:
    fontFamily: Poppins
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

**Fresh Nature** ("Eat Fresh. Live Healthy.") is a premium organic food and healthy grocery e-commerce brand. The brand personality is grounded, transparent, and nourishing—speaking to health-conscious consumers, families, and culinary enthusiasts who value sustainably sourced, farm-fresh ingredients.

The UI should evoke a sense of calm vitality, sensory freshness, and effortless trust. To achieve this, this design system pairs **Minimalism** with **Corporate / Modern** clarity:
- **Spacious, uncluttered layouts** that let high-resolution, realistic food photography take center stage.
- **Natural warmth** achieved through cream and sage surfaces rather than stark, clinical white.
- **Soft, tactile depth** using diffused shadows and generous corner radii that feel organic and approachable.

## Colors

The palette is rooted in natural botanical tones, balancing deep, trustworthy greens with warm, appetizing neutrals.

- **Primary (`#234B35` — Forest Green):** Used for primary CTAs, active navigation states, key brand accents, and high-emphasis interactive elements.
- **Secondary (`#6B9B65` — Fresh Green):** Used for secondary actions, organic/eco badges, success states, and subtle interactive highlights.
- **Tertiary (`#E9A34A` — Accent Orange):** Reserved for high-visibility moments such as promotional tags, star ratings, seasonal highlights, and "Add to Cart" micro-accents.
- **Neutral Canvas (`#F8F6ED` — Warm Cream):** The primary page background, providing a soft, organic backdrop that reduces eye strain and makes product photography pop.

### Extended Surface & Text Roles
- **Card Surface (`#FFFFFF` — Card White):** Used for product cards, category tiles, modals, and elevated containers to create crisp separation against the Warm Cream canvas.
- **Tonal Container (`#DCE8D5` — Light Sage Green):** Used for subtle section backgrounds, announcement bars, category pills, and hover states.
- **Primary Text (`#252B25`):** Deep charcoal-green for headlines and body copy, maintaining high contrast on both `#F8F6ED` and `#FFFFFF`.
- **Secondary Text (`#858B83`):** Muted sage-gray for metadata, unit prices, captions, and placeholder text.

## Typography

This design system pairs **Poppins SemiBold** for headings with **Inter** for body copy and UI controls. Poppins brings geometric warmth and editorial presence to hero banners and section titles, while Inter ensures crisp legibility for product descriptions, nutritional details, pricing, and buttons.

- **Headings (`Poppins`, 600):** Used across `display-lg`, `headline-*`, and `title-md`. On mobile viewports (`390px`), hero and section headings step down to `display-lg-mobile` (`32px`) and `headline-lg-mobile` (`28px`) to preserve vertical rhythm and prevent awkward line wrapping.
- **Body (`Inter`, 400):** `body-md` (`16px`) is the default for product descriptions and editorial copy; `body-sm` (`14px`) is used for secondary metadata and card details.
- **Buttons & Labels (`Inter`, 500):** `label-lg` (`15px`) is used for primary and secondary buttons, while `label-md` and `label-sm` serve badges, chips, and navigation links.

## Layout & Spacing

This design system uses a **12-column fluid grid** constrained to a `1440px` maximum container width, ensuring generous breathing room around product imagery and editorial sections.

- **Desktop (`1440px`):** 12 columns, `24px` (`1.5rem`) gutters, and `48px`–`64px` outer margins. Product grids typically display 4 columns (`3` grid columns per card).
- **Tablet (`768px–1024px`):** 8 columns, `20px` gutters, and `32px` outer margins. Product grids reflow to 2 or 3 columns.
- **Mobile (`390px`):** 4 columns, `16px` gutters, and `20px` outer margins. Product grids display 1 or 2 columns, and horizontal carousels are used for category browsing to conserve vertical space.

### Spacing Rhythm
- `space-xs` (`4px`) and `space-sm` (`8px`): Tight internal gaps (e.g., icon-to-label, badge padding, price-to-unit spacing).
- `space-md` (`16px`): Standard component padding and vertical spacing between form fields.
- `space-lg` (`24px`): Card internal padding and grid gutters.
- `space-xl` (`40px`): Section-level separation and hero-to-content breathing room.

## Elevation & Depth

Visual hierarchy is achieved through a combination of **Tonal Layers** and **Soft Ambient Shadows**, avoiding harsh borders or heavy drop shadows.

- **Tonal Layering:** The Warm Cream (`#F8F6ED`) canvas acts as the base layer. Card White (`#FFFFFF`) sits above it for product and category cards, while Light Sage Green (`#DCE8D5`) is used for recessed or highlighted containers such as promotional banners and filter bars.
- **Ambient Shadows:** Elevated cards, dropdowns, and sticky navigation bars use extra-diffused, low-opacity shadows tinted with deep forest green (`0 8px 24px rgba(35, 75, 53, 0.06)`). On hover, product cards gently lift with a slightly stronger shadow (`0 12px 32px rgba(35, 75, 53, 0.10)`) to provide tactile feedback.

## Shapes

This design system uses a **Rounded** shape language (`0.5rem` / `8px` base radius, `1rem` / `16px` for `rounded-lg`, and `1.5rem` / `24px` for `rounded-xl`). Soft, generous corners reinforce the organic, approachable nature of the brand.

- **Product & Category Cards:** Use `rounded-lg` (`16px` / `1rem`) to frame photography cleanly.
- **Buttons & Input Fields:** Use `rounded` (`8px`–`12px`) for a friendly, consistent silhouette.
- **Badges & Chips:** Use full pill rounding (`9999px`) to distinguish status indicators and filter tags from rectangular cards.

## Components

### Buttons
- **Primary Button:** Solid Forest Green (`#234B35`) background, Card White (`#FFFFFF`) text, `Inter Medium` (`label-lg`), `8px`–`12px` radius, `12px 24px` padding. Hover darkens slightly (`#1B3B29`).
- **Secondary Button:** Light Sage Green (`#DCE8D5`) background with Forest Green (`#234B35`) text, or a `1.5px` Forest Green outline on transparent/cream backgrounds.
- **Ghost / Text Button:** Forest Green text with subtle Light Sage background on hover.

### Input Fields
- **Text & Search Inputs:** Card White (`#FFFFFF`) fill, `1px` subtle border (`rgba(37, 43, 37, 0.15)`), `8px`–`12px` radius, `12px 16px` padding. Placeholder text uses Secondary Text (`#858B83`). Focus state transitions to a `2px` Forest Green (`#234B35`) ring.

### Cards
- **Product Cards:** Card White (`#FFFFFF`) surface, `16px` (`rounded-lg`) radius, ambient shadow, and `16px` (`space-md`) internal padding. Top-aligned `1:1` or `4:3` realistic food photography, followed by category/organic badge, `title-md` product name, `body-sm` weight/unit, price, and a compact "Add to Cart" button.
- **Category Cards:** Light Sage (`#DCE8D5`) or Card White (`#FFFFFF`) surface with `16px` radius, centered produce photography, and `title-md` label below.

### Badges & Chips
- **Organic / Eco Badges:** Pill-shaped (`9999px`), Light Sage (`#DCE8D5`) background with Forest Green (`#234B35`) `label-sm` text.
- **Promotional / Discount Badges:** Pill-shaped, Accent Orange (`#E9A34A`) background with Card White (`#FFFFFF`) text.
- **Filter Chips:** Pill-shaped, toggling between Card White (`#FFFFFF`) with subtle border and Forest Green (`#234B35`) when active.

### Lists, Checkboxes & Radio Buttons
- **Lists:** Clean vertical stacks separated by `1px` dividers (`rgba(37, 43, 37, 0.08)`) with `12px`–`16px` vertical padding.
- **Checkboxes & Radio Buttons:** `20px` hit targets with `6px` radius (checkboxes) or circular (radios). Unchecked state uses a `1.5px` Secondary Text (`#858B83`) border; checked state fills with Forest Green (`#234B35`) and a white checkmark/dot.

### Navbar & Footer
- **Navbar:** Sticky top bar on Card White (`#FFFFFF`) with `rgba(255, 255, 255, 0.95)` backdrop blur, housing the brand mark, centered search bar, category links (`label-lg`), and cart/account icons. On mobile (`390px`), collapses into a hamburger menu with a persistent cart icon.
- **Footer:** Deep Forest Green (`#234B35`) background with Warm Cream (`#F8F6ED`) text, organized into a 4-column link grid on desktop (stacking to 1 column on mobile), newsletter signup input, and organic certification badges.