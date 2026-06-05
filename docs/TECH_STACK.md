# Tech Stack — Lumière & Co.

Recommended stack for a **frontend-only** luxury commercial site that can later connect to commerce, email, and booking services.

## Core (Phase 1)

| Layer | Choice | Why |
|-------|--------|-----|
| Build | [Vite](https://vitejs.dev/) | Fast dev, simple config, excellent for static + SPA deploy |
| UI | [React](https://react.dev/) 18+ | Component model fits editorial sections and commerce UI |
| Language | [TypeScript](https://www.typescriptlang.org/) | Safer product/cart types and integration contracts |
| Routing | [React Router](https://reactrouter.com/) | Multi-page feel: shop, story, subscription, workshops |
| Styling | CSS Modules + design tokens | Boutique control without CSS-in-JS overhead; tokens keep brand consistency |
| Icons | SVG inline or small sprite | Crisp at any size; no heavy icon font |

### Why not heavier frameworks first?

- **Next.js / Astro** — Valuable when SEO, SSR, or content-heavy blogs are priorities. Start with Vite unless you need server rendering or MDX content pipelines on day one.
- **Full CSS frameworks (Bootstrap, etc.)** — Fight the bespoke luxury aesthetic; use tokens and custom components instead.

## HTML, CSS, JavaScript baseline

Even with React, the public site should still feel like a **well-crafted static site**:

- Semantic HTML5 (`header`, `nav`, `main`, `article`, `section`, `footer`)
- Progressive enhancement: core content readable without JS
- Modern CSS: custom properties, `clamp()` for fluid type, `grid`/`flex`, `prefers-reduced-motion`
- Vanilla JS only where React is unnecessary (e.g. small analytics snippet)

## Supporting libraries (optional, add when needed)

| Need | Suggestion |
|------|------------|
| Forms | React Hook Form + Zod (newsletter, contact, workshop waitlist) |
| Animation | CSS transitions first; [Motion](https://motion.dev/) only for hero or page reveals — keep subtle |
| Images | Responsive `<img>` + `srcset`; consider `@unpic/react` or build-time optimization later |
| Dates | `date-fns` for workshop schedules |
| State (cart) | React Context + `useReducer`, or [Zustand](https://zustand.docs.pmnd.rs/) if cart grows complex |

## Hosting & deploy

| Option | Notes |
|--------|-------|
| **Netlify / Vercel / Cloudflare Pages** | Ideal for Vite SPA; preview branches for client review |
| **CDN assets** | Images in `/public` or external DAM; WebP/AVIF with fallbacks |

Environment variables (never committed): `VITE_SHOPIFY_STORE_DOMAIN`, `VITE_STRIPE_PUBLISHABLE_KEY`, `VITE_KLAVIYO_LIST_ID`, etc.

## Future integrations (Phase 2+)

Document integration points in code; implement when client approves vendors.

| Capability | Recommended direction |
|------------|----------------------|
| **Catalog & checkout** | [Shopify Storefront API](https://shopify.dev/docs/api/storefront) or [Stripe Checkout](https://stripe.com/docs/payments/checkout) + own product data |
| **Subscriptions** | Shopify selling plans, Recharge, or Stripe Billing — UI already planned in architecture |
| **Email / CRM** | [Klaviyo](https://www.klaviyo.com/) or Mailchimp — newsletter and loyalty segments |
| **Loyalty** | Smile.io, LoyaltyLion, or custom lightweight points UI + backend later |
| **Workshops (Candle School)** | Calendly embed, Acuity, or Tock — booking page is mostly iframe/API + brand wrapper |
| **Analytics** | Plausible or GA4 — privacy-conscious default preferred for EU customers |

## Quality tooling

```text
ESLint + eslint-plugin-react-hooks
Prettier
TypeScript strict mode
Vitest + Testing Library (component tests for cart, forms)
```

Optional: Lighthouse CI on PRs for performance and accessibility budgets.

## Performance targets

- LCP < 2.5s on 4G (hero image optimized, font subset)
- CLS minimal (reserve space for images and fonts)
- JS budget: stay lean; code-split shop routes if bundle grows

## Migration path

If SEO or internationalization demands grow:

1. Move content pages to **Astro** or **Next.js** with React islands, or
2. Add **prerender** (vite-plugin-ssr / `@vitejs/plugin-react` + static routes) for key landing URLs

Commerce components and design tokens should port with minimal changes.
