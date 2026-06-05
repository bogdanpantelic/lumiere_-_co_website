# Brand & Content Rules — Lumière & Co.

Guidelines for copy, imagery, and content hierarchy. Every page should feel like a **slow, intentional, luxury lifestyle brand** — not a marketplace listing.

## Brand essence

| Attribute | Expression |
|-----------|------------|
| Origin | Founded 2017, Bermondsey, London; Élise Moreau, French-born maker |
| Craft | Hand-poured small batches; natural soy wax; cotton wicks; European botanicals |
| Position | Adjacent to Diptyque, Jo Malone — but warmer, more personal, craft-forward |
| Pace | Slow luxury: no urgency hacks, no mass-market tone |

## Audience

- Women **28–50**, design-conscious, affluent but discerning
- **Gift-buyers** — need confidence in presentation and scent description
- **Subscribers** — want discovery, ritual, and belonging
- Willing to pay **£35–£80** when story and aesthetic justify the price

## Voice & tone

**Do**

- Sensory, precise language: "ambered fig leaf", "rain on heated stone"
- Short, confident sentences; occasional French loanwords where natural (*atelier*, *bougie*, *provence*) — sparingly
- First-person plural sparingly ("we pour", "our studio"); Élise quotes in first person on About
- Emphasise provenance, batch size, and time invested

**Don't**

- Exclamation marks in product copy
- "Amazing deal", "must-have", "guilt-free treat"
- Generic wellness clichés ("self-care journey", "vibes")
- Emoji in customer-facing UI or marketing copy

### Example — product opening line

**Good:** *"Fig & Stone" opens with green fig and cool mineral depth — the scent of a walled garden after rain.*

**Avoid:** *Our amazing fig candle is perfect for any occasion!*

## Typography & naming

- Brand name: **Lumière & Co.** (keep the accent on first e in customer-facing headers)
- Product names: evocative, not descriptive-only — "Fig & Stone" not "Large Fig Candle"
- Collections: seasonal or narrative ("Winter Atelier", "Gift Edit") not "Sale Items"

## Visual design direction

**Reference:** Kinfolk magazine meets a Parisian apothecary.

| Principle | Expression |
|-----------|------------|
| Feel | Warm, editorial, luxury but approachable — not cold or corporate |
| Surfaces | Paper-like: parchment and cream, never pure white |
| Structure | Muted sage and deep charcoal for text, borders, and CTAs |
| Typography | Printed lookbook: refined serif headings, clean light sans body |
| Motion | Quiet hovers and fades; no bounce, flash, or gimmicky UI |

### Colour palette (approved)

| Token | Hex | Role |
|-------|-----|------|
| Parchment | `#F3EBDD` | Primary page background |
| Warm Cream | `#EADFCB` | Cards, panels, alternating sections |
| Oat Milk | `#D8C9B2` | Borders, dividers, subtle fills |
| Muted Sage | `#A8B29A` | Soft accents, tags, secondary sections |
| Olive Smoke | `#6F765F` | Muted labels, icons |
| Deep Charcoal | `#25231F` | Body text, primary buttons |
| Soft Clay | `#B88F72` | Warm highlights, hover warmth |
| Aged Brass | `#A9824A` | Sparingly — luxury accent only |

**Avoid:** pure white (`#FFFFFF`), purple/violet, neon primaries, cold blue-greys, generic beauty-brand gradients.

Full tokens and component specs: [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md).

### Typography (approved)

| Role | Font direction |
|------|----------------|
| Headings | Refined serif — e.g. **Cormorant Garamond** (Google Fonts) |
| Body | Clean light sans — e.g. **Source Sans 3** or **Inter** (300–400 weight) |
| Labels | Uppercase sans, generous letter-spacing |
| Accent | Serif italic for scent names and pull quotes |

Headings should feel airy and editorial, not heavy bold ecommerce. Body stays highly readable at 16–18px.

### Imagery (design)

| Type | Direction |
|------|-----------|
| Product | Soft natural light, matte surfaces, linen/textile props, shallow depth of field |
| Lifestyle | Real studio, hands pouring wax, botanicals on stone — not stock "spa" photos |
| Colour | Warm neutrals, deep greens, soft cream, charcoal; avoid saturated primaries |
| People | Élise or artisans in context; diverse hands/gifting moments when staged |

Alt text: describe scent mood and object, not "image of candle".

## Content hierarchy (per page type)

### Home (must-have section order)

1. **Hero** — full-width atmospheric atelier entry + tagline
2. **Our Story** — Élise, Bermondsey studio, sourcing (with photos)
3. **The Collection** — product grid, scent notes on hover, quick-add
4. **Seasonal Drop** — countdown to next limited edition + email capture
5. **Process** — botanical to finished candle journey
6. **Workshop Booking** — calendar/availability (frontend mock first)
7. **Testimonials** — warm quotes, handwritten feel — no star-rating blocks
8. **Newsletter** — strong offer (10% off first order or free scent sample)
9. **Footer** — stockist map, social, sustainability

See [UX_AND_COMMERCE_RULES.md](UX_AND_COMMERCE_RULES.md) for interaction detail.

### Product detail

1. Product name + one-line scent poetry
2. Hero image
3. Story paragraph (why this scent exists)
4. Scent pyramid (top / heart / base)
5. Materials & batch craft
6. Price, size, burn time
7. Add to cart + gift note
8. Related scents (editorial, max 3)

### About / Provenance

- Narrative arc: Élise → studio → sourcing → pour
- Named farms/foragers where possible (even if anonymised regionally at first)
- Photography of process over equipment specs

### Subscription

- Ritual and discovery, not "save money"
- What's in a box, frequency, pause/skip (when live)
- Social proof: subtle, no star-rating widgets

## Product copy template

```markdown
## [Product Name]
*[One-line scent poetry]*

[2–3 sentences: inspiration, mood, when to burn]

**Notes**
- Top: …
- Heart: …
- Base: …

**Craft**
Natural soy wax, cotton wick, … [botanical detail]. Hand-poured in Bermondsey in batches of [N].

**Burn** ~[X] hours · [size]g · £[price]

**Gifting** [Packaging description — box, ribbon, message card if applicable]
```

## Trust & compliance

- Clear shipping regions, returns, and candle safety (trim wick, never leave unattended)
- Allergen/sensitivity note if fragrance oils used
- GDPR-friendly newsletter copy (what they receive, unsubscribe)

## Conversion without cheapening

- CTAs: "Add to bag", "Explore the collection", "Join the atelier list" — not "Shop now!!!"
- Gift messaging on PDP and cart; newsletter may use **10% off first order** or **free scent sample** as approved offer
- Seasonal Drop countdown is **client-required** — prominent and conversion-focused, but styled with parchment/charcoal palette (not neon sale graphics)
- Subscription framed as *membership in the ritual*, not a transaction

## Content ownership

| Area | Owner (client) | Implementation (dev) |
|------|----------------|----------------------|
| Product stories, scent names | Client | Structure in data/CMS |
| Photography | Client / photographer | Optimize and lazy-load |
| Legal, shipping | Client | Static pages |
| UI microcopy (buttons, errors) | Dev with brand doc | Keep tone aligned |
