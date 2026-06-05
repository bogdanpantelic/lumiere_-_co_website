# Design System — Lumière & Co.

Implementation guide for visual design: tokens, typography, components, and must-have homepage sections.

**Direction:** Kinfolk magazine meets a Parisian apothecary — warm, editorial, luxury but approachable.

---

## Design tokens (`src/styles/tokens.css`)

```css
:root {
  /* Backgrounds — never use pure white */
  --color-parchment: #F3EBDD;
  --color-warm-cream: #EADFCB;
  --color-oat: #D8C9B2;

  /* Accents */
  --color-muted-sage: #A8B29A;
  --color-olive-smoke: #6F765F;
  --color-soft-clay: #B88F72;
  --color-aged-brass: #A9824A;

  /* Text & UI chrome */
  --color-deep-charcoal: #25231F;
  --color-charcoal-muted: #4A4743;

  /* Semantic aliases */
  --background-page: var(--color-parchment);
  --background-surface: var(--color-warm-cream);
  --background-elevated: var(--color-oat);
  --text-primary: var(--color-deep-charcoal);
  --text-secondary: var(--color-charcoal-muted);
  --accent-primary: var(--color-muted-sage);
  --accent-luxury: var(--color-aged-brass);
  --border-warm: var(--color-oat);

  /* Typography */
  --font-serif: "Cormorant Garamond", Georgia, "Times New Roman", serif;
  --font-sans: "Source Sans 3", "Inter", system-ui, sans-serif;

  --text-h1: clamp(2.75rem, 5vw, 5.5rem);
  --text-h2: clamp(2rem, 3.5vw, 3.5rem);
  --text-h3: clamp(1.5rem, 2.5vw, 2.25rem);
  --text-body: clamp(1rem, 1.1vw, 1.125rem);
  --text-small: 0.875rem;
  --text-label: 0.75rem;

  --leading-tight: 1.15;
  --leading-body: 1.6;
  --tracking-label: 0.12em;

  /* Spacing (4px base) */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-24: 6rem;

  /* Layout */
  --max-content: 75rem;
  --radius-soft: 2px;
  --shadow-subtle: 0 4px 24px rgba(37, 35, 31, 0.06);

  /* Motion */
  --ease-editorial: cubic-bezier(0.4, 0, 0.2, 1);
  --duration-fast: 200ms;
  --duration-normal: 350ms;
}
```

### Forbidden colours

Do not use `#FFFFFF`, purple/violet family (`#6B46C1`, etc.), or saturated ecommerce reds/oranges for primary UI.

---

## Typography

| Element | Font | Weight | Notes |
|---------|------|--------|-------|
| `h1`, hero | `--font-serif` | 400–500 | Large, airy; optional italic for emphasis |
| `h2`, `h3` | `--font-serif` | 400–500 | Section titles |
| Body | `--font-sans` | 300–400 | 16–18px, `--leading-body` |
| Labels / nav | `--font-sans` | 400 | Uppercase, `--tracking-label` |
| Scent names | `--font-serif` italic | 400 | Product cards, hover overlays |
| Testimonials | `--font-serif` italic or script fallback | — | Warm, quote-led |

**Google Fonts import (suggested):**

```html
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Source+Sans+3:wght@300;400;500&display=swap" rel="stylesheet">
```

Optional testimonial script: `Caveat` or `Dancing Script` — use sparingly, one weight only.

---

## Buttons

| Variant | Background | Text | Border |
|---------|------------|------|--------|
| Primary | `--color-deep-charcoal` | `--color-parchment` | none |
| Secondary | transparent | `--color-deep-charcoal` | 1px `--border-warm` |
| Tertiary | — | `--color-deep-charcoal` | underline on hover |

- Min height 44px; padding horizontal `--space-6`
- Hover: slight opacity or `--color-soft-clay` border shift — no scale bounce
- Quick-add on cards: small icon button or "Add to bag" text, same charcoal palette

---

## Cards & surfaces

- Background: `--background-surface` or `--background-elevated`
- Border: 1px `var(--border-warm)` optional
- Shadow: `--shadow-subtle` or none
- Product image: consistent aspect ratio (e.g. 4:5), no harsh white matting

---

## Must-have sections (homepage)

### 1. HeroAtelier

- Full-viewport or min 80vh atmospheric image (studio, pour, botanicals)
- Soft parchment gradient overlay for text legibility
- Tagline in serif: e.g. *"Hand-poured in Bermondsey since 2017."*
- Primary CTA: Explore the collection
- Feel: walking into the atelier, not landing on a shop homepage

### 2. StoryWithGallery

- Split or stacked: portrait of Élise + studio photos
- Copy: background, Bermondsey, sourcing philosophy
- Link: Read our story → `/about`
- Gallery: 2–4 images, thin gutters, no carousel autoplay

### 3. CollectionGrid

- 2–3 column grid (1–2 mobile)
- **Hover (desktop):** reveal scent notes overlay (top / heart / base summary)
- **Quick-add:** visible on hover/focus; always available on touch (no hover-only gate)
- Card default: image, name, one-line descriptor, price

### 4. SeasonalDropCountdown

- **Client-required, conversion-focused** — prominent placement after collection
- Live countdown: days, hours, minutes, seconds to next limited edition
- Headline + short scarcity copy (real launch date from `src/data/seasonalDrop.ts`)
- Email capture inline: "Notify me at launch" / waitlist
- Style: large numerals in serif or tabular sans; charcoal on parchment — **not** neon, not flashing
- CTA: Join the waitlist

### 5. ProcessJourney

- Horizontal scroll or stepped grid: raw botanical → wax pour → trim wick → finished candle
- Captions per step; before/after or process photography
- Optional: subtle line connector between steps

### 6. WorkshopCalendarMock

- Month grid or list of upcoming sessions
- Slots: available / few left / full (static mock data)
- Select slot → summary panel → **Book your place** (mock confirmation modal)
- Label mock state in dev: booking does not persist until Calendly/API wired
- Full page also at `/candle-school`

### 7. TestimonialNotes

- 2–4 quotes; no star icons, no aggregate rating
- Optional script/italic font for quote body; attribution in small sans
- Layout: staggered or single featured quote with portrait

### 8. NewsletterOffer

- Strong offer copy: **10% off your first order** OR **free scent sample with signup**
- Single email field + submit on parchment panel
- GDPR line below field
- Success message on-brand, not generic "Thanks for subscribing!"

### 9. StockistFooter

- Multi-column footer on `--color-deep-charcoal` or darker parchment band
- **Stockist map:** list or simple map embed of UK/EU stockists
- Social: Instagram primary
- **Sustainability statement:** soy wax, cotton wicks, small-batch, packaging
- Shop, Story, Legal links

---

## Hover & interaction patterns

| Element | Desktop | Touch / keyboard |
|---------|---------|------------------|
| Product card | Scent notes overlay + quick-add fade in | Notes below image or tap info icon; quick-add always visible |
| Buttons | Opacity / border shift | Same |
| Countdown | Static update each second | Same |
| Links | Underline grow | Focus ring visible |

Respect `prefers-reduced-motion`: disable overlay animations; show notes statically.

---

## Imagery treatment

- Warm colour grade; lift shadows slightly
- `object-fit: cover` in frames with reserved aspect ratio (prevent CLS)
- Hero: priority load; below-fold: lazy
- Alt text: sensory + subject (see brand doc)

---

## Component file map

| Section | Suggested path |
|---------|----------------|
| HeroAtelier | `src/features/home/HeroAtelier.tsx` |
| StoryWithGallery | `src/features/story/StoryWithGallery.tsx` |
| CollectionGrid | `src/features/catalog/CollectionGrid.tsx` |
| SeasonalDropCountdown | `src/features/seasonal/SeasonalDropCountdown.tsx` |
| ProcessJourney | `src/features/story/ProcessJourney.tsx` |
| WorkshopCalendarMock | `src/features/workshops/WorkshopCalendarMock.tsx` |
| TestimonialNotes | `src/features/social/TestimonialNotes.tsx` |
| NewsletterOffer | `src/features/newsletter/NewsletterOffer.tsx` |
| StockistFooter | `src/components/layout/StockistFooter.tsx` |

Shared primitives: `Button`, `Section`, `Container`, `Input`, `CountdownUnit` in `src/components/`.

---

## Related docs

- [BRAND_AND_CONTENT_RULES.md](BRAND_AND_CONTENT_RULES.md) — voice and content
- [UX_AND_COMMERCE_RULES.md](UX_AND_COMMERCE_RULES.md) — flows and accessibility
- [ARCHITECTURE.md](ARCHITECTURE.md) — routing and data boundaries
