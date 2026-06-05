# Skills — Working on Lumière & Co.

Short operating guide for developers and AI agents building this frontend.

## Before you code

1. Read [docs/BRAND_AND_CONTENT_RULES.md](docs/BRAND_AND_CONTENT_RULES.md) for voice and positioning.
2. Read [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) for colours, typography, and section specs.
3. Read [docs/UX_AND_COMMERCE_RULES.md](docs/UX_AND_COMMERCE_RULES.md) for layout and conversion patterns.
4. Read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for folder and feature boundaries.

## Non-negotiables

- **Premium, not generic** — No stock ecommerce templates or neon sale UI. Parchment palette, editorial pacing. Client-approved countdown and newsletter offer are allowed when styled on-brand.
- **Story before SKU** — Product and collection pages lead with scent narrative, provenance, and craft; price and add-to-cart support the story.
- **Accessible luxury** — Semantic HTML, keyboard navigation, visible focus, sufficient contrast, meaningful alt text. Beauty must not sacrifice usability.
- **Frontend-only honesty** — Cart, checkout, loyalty, and bookings use UI + mock or integration stubs until real APIs exist. Do not fake successful payments.
- **Mobile-first** — Most browsing and gifting decisions happen on phone; test narrow viewports first.

## How to implement

| Task | Approach |
|------|----------|
| New page | Add under `src/pages/`, compose from `src/components/` and `src/features/` sections |
| New UI block | Reusable section in `src/components/`; page-specific glue in `src/features/` |
| Product data | Static JSON/TS in `src/data/` until Shopify Storefront or CMS is wired |
| Styles | Design tokens in `src/styles/tokens.css`; component-scoped CSS Modules or co-located CSS |
| Forms | Newsletter, contact, waitlist — validate client-side; POST to documented integration endpoint when live |

## What to avoid

- Neon flashing countdowns, pure white/purple UI, "BUY NOW" banners, cluttered cross-sells, star-rating widgets on homepage
- Breaking brand tone with casual copy or emoji in customer-facing UI
- Monolithic page files thousands of lines long
- Hard-coding secrets or API keys in the repo
- Adding a backend framework "just in case" — keep scope frontend until integrations are defined

## Definition of done (UI work)

- [ ] Matches brand and UX docs
- [ ] Works on mobile and desktop
- [ ] Keyboard and screen-reader reasonable
- [ ] Uses shared tokens and components where possible
- [ ] Commerce flows clearly label mock vs live integration

## Related rules

Cursor enforces condensed versions in `.cursor/rules/`. Prefer those files during active editing sessions.
