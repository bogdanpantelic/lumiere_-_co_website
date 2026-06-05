# Lumière & Co. — Website

Frontend for **Lumière & Co.**, a boutique artisan candle studio founded in 2017 by Élise Moreau in London's Bermondsey. Hand-poured in small batches with natural soy wax, cotton wicks, and European botanicals.

## What this site must do

| Pillar | Goal |
|--------|------|
| **Sell** | Drive direct e-commerce conversions; reduce dependency on Etsy and stockists |
| **Tell our story** | Provenance, atelier, Élise's craft — customers buy *us*, not just a candle |
| **Build community** | Newsletter, loyalty programme, and eventually Candle School workshop booking |

## Audience

Design-conscious women aged 28–50, gift-buyers, and a growing subscription segment. Price band £35–£80 per candle. Positioning: slow, intentional luxury alongside Diptyque and Jo Malone, with a more personal, craft-forward narrative.

## Documentation

| Document | Purpose |
|----------|---------|
| [docs/TECH_STACK.md](docs/TECH_STACK.md) | Recommended tools and integrations |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Folder structure, pages, and boundaries |
| [docs/BRAND_AND_CONTENT_RULES.md](docs/BRAND_AND_CONTENT_RULES.md) | Voice, imagery, and copy |
| [docs/UX_AND_COMMERCE_RULES.md](docs/UX_AND_COMMERCE_RULES.md) | Luxury UX and commerce patterns |
| [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) | Colours, typography, tokens, must-have sections |
| [SKILLS.md](SKILLS.md) | How contributors and AI should work on this repo |

## Cursor rules

Project-specific AI guidance lives in `.cursor/rules/`:

- `lumiere-brand.mdc` — brand and tone (always on)
- `frontend-architecture.mdc` — code structure and accessibility
- `commerce-ux.mdc` — shop, cart, and conversion patterns
- `design-system.mdc` — tokens, palette, homepage sections

## Local setup (once scaffolded)

```bash
npm install
npm run dev
```

Expected stack: **Vite + React + TypeScript**. See [docs/TECH_STACK.md](docs/TECH_STACK.md) for full recommendations.

## Status

Vite + React + TypeScript scaffold with homepage sections per `docs/DESIGN_SYSTEM.md`.

```bash
npm install
npm run dev
```
