# Architecture — Lumière & Co.

Frontend-only architecture for a luxury candle brand site: **sell**, **tell story**, **build community**.

## High-level structure

```mermaid
flowchart TB
  subgraph pages [Pages]
    Home
    Shop
    ProductDetail
    About
    Provenance
    Subscription
    Loyalty
    CandleSchool
  end

  subgraph features [Features]
    Catalog
    Cart
    StorySections
    Newsletter
    LoyaltyUI
    WorkshopBooking
  end

  subgraph data [Data Layer]
    StaticProducts
    ContentCopy
    IntegrationAdapters
  end

  pages --> features
  features --> data
  IntegrationAdapters --> FutureAPIs[Shopify Stripe Klaviyo Calendly]
```

## Repository layout (target)

```text
lumiere-website/
├── public/                 # Static assets, favicon, og images
├── src/
│   ├── app/                # Router, providers, root layout
│   ├── pages/              # Route-level page components
│   ├── components/         # Reusable UI: Button, Card, Section, Header...
│   ├── features/           # Domain UI: cart, catalog, newsletter, loyalty
│   ├── data/               # Products, collections, copy, nav config
│   ├── styles/             # tokens.css, globals.css, typography
│   ├── assets/             # Imported images, fonts
│   ├── lib/                # Utils, API client stubs, formatters
│   └── types/              # Product, Cart, Collection, Workshop
├── docs/                   # This documentation
├── .cursor/rules/          # AI project rules
└── index.html
```

## Page map

| Route | Page | Primary job |
|-------|------|-------------|
| `/` | Home | Must-have sections: Hero, Story, Collection, Seasonal Drop, Process, Workshop, Testimonials, Newsletter, Footer |
| `/shop` | Catalog | Browse collections; filter by scent family, occasion, gift |
| `/shop/:slug` | Product detail | Editorial PDP: story, notes, materials, add to cart, gift option |
| `/about` | About / Atelier | Élise, Bermondsey studio, craft process |
| `/provenance` | Ingredients | Farms, foragers, soy wax, botanicals — trust and differentiation |
| `/subscription` | Subscription boxes | Recurring offer, benefits, FAQ, CTA |
| `/loyalty` | Loyalty programme | Points/tiers explainer, sign-in CTA (future account) |
| `/candle-school` | Workshops | Candle School: schedule, booking embed, waitlist |
| `/journal` | (optional) | Editorial posts — Phase 2 |
| `/contact` | Contact | Studio hours, wholesale inquiry, customer care |

Legal: `/privacy`, `/terms`, `/shipping-returns` — footer links, minimal templates.

## Feature modules

### `features/catalog`

- Product grid, collection headers, filters
- Data from `src/data/products.ts` until Shopify Storefront adapter exists

### `features/cart`

- Line items, quantities, gift message field
- Persist cart in `localStorage` for guest sessions
- Checkout button → external checkout URL or Shopify cart (integration stub)

### `features/home` (homepage sections)

| Component | Responsibility |
|-----------|----------------|
| `HeroAtelier` | Full-width hero, tagline, primary CTA |
| `StoryWithGallery` | Élise, studio, sourcing + images |
| `CollectionGrid` | Product grid, hover scent notes, quick-add |
| `SeasonalDropCountdown` | Live timer + waitlist email capture |
| `ProcessJourney` | Botanical-to-candle steps |
| `WorkshopCalendarMock` | Availability UI, mock booking flow |
| `TestimonialNotes` | Quote-led testimonials |
| `NewsletterOffer` | 10% off or free sample signup |
| `StockistFooter` | Stockists, social, sustainability, legal |

`HomePage` composes the above in order; no business logic in the page file itself.

### `features/story`

- Reusable sections: `StoryWithGallery`, `ProcessJourney`, `ProvenanceTimeline`, `AtelierGallery`, `FounderQuote`

### `features/newsletter`

- Footer and dedicated signup; double opt-in messaging when Klaviyo is live

### `features/loyalty`

- Marketing explainer + "Join" CTA; account area placeholder

### `features/workshops`

- `WorkshopCalendarMock` — month/slot UI, mock book confirmation
- `src/data/workshops.ts` — static sessions, capacity, dates
- Future: Calendly embed or `BookingAdapter` in `src/lib/integrations/`

### `features/seasonal`

- `SeasonalDropCountdown` — reads `launchAt`, product name from `src/data/seasonalDrop.ts`
- Waitlist form → newsletter adapter (mock until Klaviyo)

## Component layering

```text
pages/          → orchestration only: fetch params, compose sections
features/       → business UI: ProductGrid, CartDrawer, SubscriptionPlans
components/     → dumb UI: Button, Image, Typography, Layout primitives
```

**Rule:** Pages should not contain complex styling or cart logic — delegate to features.

## Data model (TypeScript sketch)

```typescript
interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  story: string;           // Long-form editorial
  scentNotes: { top: string[]; heart: string[]; base: string[] };
  materials: string[];     // Soy wax, cotton wick, etc.
  priceGbp: number;
  images: { src: string; alt: string }[];
  collectionSlug: string;
  giftReady: boolean;
  subscriptionEligible: boolean;
}

interface CartLine {
  productId: string;
  quantity: number;
  giftMessage?: string;
}
```

## Frontend-only boundaries

| In scope now | Out of scope until integration |
|--------------|--------------------------------|
| All layouts, copy, imagery | Payment capture |
| Cart UI and local state | Inventory sync |
| Mock checkout redirect | User accounts / order history |
| Form UI + validation | Email sending (server) |
| Loyalty marketing page | Points engine |
| Workshop calendar mock + mock confirm modal | Real booking/payment API |
| Seasonal countdown UI + waitlist form | Live inventory sync at launch |

Use `src/lib/integrations/` for adapter interfaces:

```typescript
// Example: swap mock for Shopify without rewriting UI
export interface CommerceAdapter {
  getProducts(): Promise<Product[]>;
  createCheckout(lines: CartLine[]): Promise<{ url: string }>;
}
```

## Homepage composition

```typescript
// src/pages/HomePage.tsx — illustrative
export function HomePage() {
  return (
    <>
      <HeroAtelier />
      <StoryWithGallery />
      <CollectionGrid limit={6} showQuickAdd />
      <SeasonalDropCountdown />
      <ProcessJourney />
      <WorkshopCalendarMock compact />
      <TestimonialNotes />
      <NewsletterOffer offer="percent_off" /> {/* or "free_sample" */}
      <StockistFooter />
    </>
  );
}
```

## Routing (React Router)

```typescript
// src/app/routes.tsx — illustrative
[
  { path: '/', element: <HomePage /> },
  { path: '/shop', element: <ShopPage /> },
  { path: '/shop/:slug', element: <ProductPage /> },
  { path: '/about', element: <AboutPage /> },
  { path: '/provenance', element: <ProvenancePage /> },
  { path: '/subscription', element: <SubscriptionPage /> },
  { path: '/loyalty', element: <LoyaltyPage /> },
  { path: '/candle-school', element: <CandleSchoolPage /> },
]
```

## SEO & meta

- Per-route `title` and `description` via React Helmet Async or Vite SSR prerender later
- Open Graph images per product and home
- Structured data (`Product`, `Organization`) when URLs are stable

## Security notes

- No secrets in client bundle except **publishable** keys (Stripe publishable, Storefront token with read-only scope)
- Sanitize any user-generated gift messages before display
- CSP headers configured at host for script/embed allowlist (Calendly, etc.)
