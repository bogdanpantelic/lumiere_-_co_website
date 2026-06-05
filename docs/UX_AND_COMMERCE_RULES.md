# UX & Commerce Rules — Lumière & Co.

Luxury e-commerce UX for a frontend-only build: editorial first, conversion clear, community woven in.

## Design principles

1. **Editorial pacing** — Generous whitespace, large imagery, limited items per row (2–3 desktop, 1–2 mobile)
2. **One primary action per viewport** — Usually shop collection or add to bag; secondary actions visually quieter
3. **Trust through craft** — Provenance, materials, studio photos — not trust badges clutter
4. **Gift-ready by default** — Gift wrap option, message field, and "pairs well with" on PDP
5. **No dark patterns** — No pre-checked marketing, no fake scarcity, no intrusive exit popups

## Layout system

| Token | Usage |
|-------|--------|
| Max content width | ~1200px for text; full-bleed for hero imagery |
| Grid | 12-column mental model; product grids 2–3 columns |
| Spacing scale | 4, 8, 16, 24, 32, 48, 64, 96px rhythm |
| Touch targets | Min 44×44px for cart, nav, CTAs |

Use design tokens in `src/styles/tokens.css` — never magic numbers scattered in components. Full visual spec: [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

## Homepage — must-have sections

Client-required order for `/`:

| # | Section | UX requirements |
|---|---------|-----------------|
| 1 | **Hero** | Full-width atmospheric imagery; atelier tagline; primary shop CTA |
| 2 | **Our Story** | Élise, Bermondsey studio, sourcing; photo gallery; link to `/about` |
| 3 | **The Collection** | Product grid; scent notes on hover; **quick-add to basket** |
| 4 | **Seasonal Drop** | **Live countdown** to next limited edition; email waitlist capture |
| 5 | **Process** | Botanical → finished candle journey (before/after or step strip) |
| 6 | **Workshop Booking** | Calendar/availability UI; **frontend mock** until booking API |
| 7 | **Testimonials** | Warm quotes; handwritten/script feel; **no star ratings** |
| 8 | **Newsletter** | Strong offer: 10% off first order **or** free scent sample |
| 9 | **Footer** | Stockist map, social links, sustainability statement |

```mermaid
flowchart TB
  hero[Hero] --> story[OurStory]
  story --> collection[TheCollection]
  collection --> seasonal[SeasonalDropCountdown]
  seasonal --> process[ProcessJourney]
  process --> workshop[WorkshopBooking]
  workshop --> testimonials[Testimonials]
  testimonials --> newsletter[NewsletterOffer]
  newsletter --> footer[StockistFooter]
```

## Navigation

**Header (persistent)**

- Logo → Home
- Shop (collections dropdown when multiple)
- Our Story (About, Provenance)
- Subscription
- Candle School
- Cart icon with count
- Optional: Account (disabled until auth exists)

**Footer (StockistFooter)**

- Stockist map (list or embed) — UK/EU stockists
- Sustainability statement (materials, packaging, small-batch)
- Shop, Story, Subscription, Loyalty, Contact
- Social (Instagram primary)
- Legal links
- Newsletter may also appear as dedicated **NewsletterOffer** section above footer

Mobile: hamburger or bottom sheet menu; cart always reachable.

## Commerce flows

### Catalog (`/shop`) and homepage Collection grid

- Collection hero with short editorial intro
- Filters: scent family, collection, "gift edit", subscription-eligible — chips not heavy sidebar
- Product card:
  - Image (consistent aspect ratio)
  - Name, one-line scent descriptor, price
  - **Hover (desktop):** overlay with scent notes (top / heart / base summary)
  - **Quick-add:** add to basket without leaving grid; confirm via cart drawer/count update
  - **Touch:** scent notes via always-visible summary or info control; quick-add always visible
  - Keyboard: focus reveals notes overlay; Enter on quick-add adds line item

### Product detail (`/shop/:slug`)

```text
[Gallery]     [Name + tagline + price]
              [Story]
              [Notes pyramid]
              [Materials]
              [Quantity] [Add to bag]
              [Gift message toggle]
              [Subscription upsell if eligible]
              [Related products — max 3]
```

- Sticky add-to-bag on mobile after scroll past hero
- Size/variant selector if multiple SKUs — clear labels

### Cart

- Slide-over drawer or dedicated `/cart` page
- Line: image, name, variant, price, qty stepper, remove
- Gift message per line or order-level
- Subtotal; shipping note ("Calculated at checkout")
- CTA: **Proceed to checkout** → external URL or integration
- Continue shopping link — quiet text style

### Checkout (integration boundary)

Frontend stops at handoff:

- Shopify hosted checkout, or
- Stripe Checkout redirect

Show loading state on CTA; handle errors with calm copy: *"We couldn't open checkout. Please try again or contact the studio."*

### Subscription (`/subscription`)

- Plan cards: frequency, price, what's included
- Compare to single purchase without shaming
- FAQ accordion: pause, skip, shipping
- CTA: **Start your subscription** → same checkout integration pattern

## Story & community UX

### Newsletter (NewsletterOffer)

- Dedicated homepage section + footer variant
- **Offer (client-approved):** 10% off first order OR free scent sample — state clearly in headline
- Fields: email; optional first name later
- Success: on-brand confirmation mentioning offer delivery (e.g. code email when Klaviyo live)
- Error: inline, no `alert()`

### Seasonal Drop countdown

- Prominent section — conversion-focused but on-brand (parchment/charcoal, large serif numerals)
- Live timer to real `launchAt` from data — no fake rolling deadlines
- Email capture: waitlist for limited edition
- Post-launch: swap to "Shop the drop" or hide section via config

### Process journey

- 4–6 steps: botanical → wax → pour → cure → finished product
- Captions emphasise craft; photography over icon-only diagrams

### Testimonials

- Quote cards only; optional script/italic styling
- Attribution: first name + city or "gift buyer" — no 5-star rows, no Trustpilot widget clone

### Workshop booking (mock)

- `WorkshopCalendarMock`: month view, slot list, availability states
- User selects slot → summary → **Book your place** → mock success modal (no payment)
- Dev: label as mock; production: replace with Calendly embed or booking API adapter

### Loyalty (`/loyalty`)

- Explain tiers/points in plain language
- CTA: **Join the programme** → waitlist or future account
- Do not promise rewards not configured in backend

### Candle School (`/candle-school`)

- Reuse `WorkshopCalendarMock` at full-page scale
- Workshop detail: date, duration, level, price, spots left (static/mock)
- Primary: **Book your place** → mock flow now; Calendly/API later
- Secondary: private group inquiry → Contact

## States & feedback

| State | Pattern |
|-------|---------|
| Loading | Skeleton screens for product grid; no spinners on full page |
| Empty cart | Illustration or copy + link to shop |
| Out of stock | Disable add to bag; offer notify me (email capture) |
| Form success | Inline confirmation, no redirect |
| Errors | Human, non-technical; preserve form input |

## Accessibility

- WCAG 2.1 AA target for text contrast
- Focus visible on all interactive elements
- Cart drawer traps focus; Esc closes
- Live region for cart count updates
- Do not rely on colour alone for sale/stock status

## Performance UX

- Lazy-load below-fold images
- Priority load hero and first product image
- Prefetch `/shop` on home CTA hover (optional)

## Analytics events (when connected)

Name events consistently:

- `view_item`, `add_to_cart`, `begin_checkout`
- `newsletter_signup`, `subscription_cta_click`
- `workshop_booking_click`

No personally identifiable data in event names.

## Anti-patterns for this brand

| Avoid | Prefer |
|-------|--------|
| Neon flashing countdown, fake scarcity | Client Seasonal Drop timer — styled premium, real `launchAt` |
| Pure white backgrounds, purple accents | Parchment/cream palette per design system |
| Star ratings on homepage | TestimonialNotes — warm quotes only |
| Generic "% OFF" red sale banners | Newsletter offer in dedicated section; Seasonal Drop waitlist |
| Infinite scroll shop | Paginated or "Load more" with clear end |
| Chat widget covering CTA | Contact link in footer |
| Hover-only quick-add with no touch fallback | Quick-add + notes accessible on all devices |

## Mock vs live labelling (dev)

During frontend-only phase, show a discreet dev-only banner or console warning when:

- Checkout URL is `#mock-checkout`
- Newsletter POST goes to `/api/mock`
- Loyalty points are static numbers
- Workshop booking shows mock confirmation only
- Seasonal countdown uses static `launchAt` until CMS-driven

Remove or hide before production launch.
