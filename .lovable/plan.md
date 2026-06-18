
# Kaveh Bahman | Dubai Real Estate — Build Plan

A premium, conversion-focused demo site closely matching the uploaded reference, with full EN / AR / FA multilingual + RTL support.

## Tech & Stack Decisions

- TanStack Start (existing template), Tailwind v4, shadcn/ui already present.
- i18n: lightweight custom React context (`LanguageProvider`) with 3 dictionaries (en/ar/fa) — no extra deps. Sets `<html lang>` and `<html dir>` dynamically.
- Animations: Framer Motion (already-supported pattern) for subtle scroll reveals + marquee.
- Fonts via `<link>` in `__root.tsx` head (per project rules — no remote `@import` in styles.css):
  - English: **Cormorant Garamond** (headings) + **Inter** (body)
  - Persian: **Vazirmatn** (premium editorial Persian)
  - Arabic: **Noto Kufi Arabic** (luxury Arabic readability)
  - Font-family swaps automatically based on active language.
- Images: generated via imagegen and saved to `src/assets/` (Dubai skyline hero, project tiles for JVC/Creek Harbour/Dubai Islands/Binghatti/Danube, advisor portrait placeholder, lead-capture background, footer portrait). Unique image per slot — no reuse.
- Logo: generated transparent PNG "KB" monogram in gold on dark, matching brand.

## Design System (added to `src/styles.css`)

Palette tokens (oklch):
- `--background` warm off-white `oklch(0.97 0.012 75)`
- `--foreground` deep charcoal `oklch(0.18 0.015 250)`
- `--primary` warm gold `oklch(0.76 0.13 75)` / `--primary-foreground` charcoal
- `--secondary` sand beige `oklch(0.92 0.025 75)`
- `--accent` muted Dubai blue `oklch(0.42 0.06 240)`
- `--surface-dark` `oklch(0.16 0.02 250)` for dark sections
- Gradients + soft shadows tokens (`--shadow-elegant`, `--gradient-gold`).
- Light theme only (matches reference; no dark-mode toggle in scope).

## Routes

```
src/routes/
  __root.tsx            # head fonts, html lang/dir from LanguageProvider, Header + Outlet + Footer
  index.tsx             # 6-section homepage
  about.tsx             # skeleton
  services.tsx          # skeleton
  contact.tsx           # skeleton
```

Each route gets its own `head()` with localized-ready title, description, og:*, canonical (relative).

## Components

```
src/components/
  layout/
    Header.tsx          # transparent->solid on scroll, desktop nav + lang switcher + WhatsApp CTA
    MobileHeader.tsx    # logo + name + tagline + hamburger right-drawer
    MobileBottomBar.tsx # sticky bottom nav on mobile (Home/Projects/About/WhatsApp)
    Footer.tsx          # social grid, sitemap, portrait, slogan, WhatsApp CTA
  home/
    Hero.tsx            # cinematic bg + overlay + dual CTA + RTL mirroring
    TrustMarquee.tsx    # slow marquee, direction follows lang dir
    InvestmentPathways.tsx  # 3 cards, mobile horizontal swipe
    FeaturedOpportunities.tsx # 5 project cards, mobile horizontal swipe
    AdvisorAuthority.tsx     # portrait + 4 stat cards
    Testimonials.tsx         # 3 placeholder cards, mobile swipe
    LeadCapture.tsx          # form + WhatsApp CTA, bg image
  ui/
    LanguageSwitcher.tsx     # dropdown EN / عربي / فارسی
    SectionReveal.tsx        # motion wrapper
  i18n/
    LanguageProvider.tsx     # context + hook useT()
    dictionaries/{en,ar,fa}.ts
```

## Section-by-section content (keys live in dictionaries)

1. **Hero** — eyebrow / headline / sub / two CTAs exactly as briefed; Dubai skyline bg extending behind transparent header; gold-tinted dark overlay. RTL: text right-aligned, image mirrored via `scaleX(-1)` on a wrapper.
2. **Trust marquee** — 5 chips with lucide icons; CSS keyframes animation, direction-aware.
3. **Investment Pathways** — dark section, 3 gold-ring icon cards, mobile = snap-x scroller.
4. **Featured Opportunities** — light section, 5 project cards (JVC, Creek Harbour, Dubai Islands, Binghatti, Danube), each with location tag, payment-plan badge, "View Project Details" link; mobile horizontal scroll.
5. **Advisor Authority** — dark section, portrait left + headline + 4 icon stat cards + "Speak With Kaveh" WhatsApp CTA.
6. **Testimonials** — light section, 3 elegant quote cards with 5-star row, mobile swipe; explicit "demo placeholder" note as in reference.
7. (Lead capture is section 6 in the spec) — dark section with property bg, form fields: name, WhatsApp, budget (select), goal (select), preferred area (select), message; confidentiality strip.

## Multilingual / RTL behaviour

- `LanguageProvider` writes `document.documentElement.lang` + `dir` and stores selection in `localStorage`.
- Tailwind logical properties (`ms-`, `me-`, `ps-`, `pe-`, `text-start`, `text-end`) used throughout so layouts auto-flip.
- Direction-sensitive items (arrows in CTAs, marquee animation, hero image mirroring) check `dir` from context.
- Language switcher in desktop header + mobile drawer.

## Skeleton pages

- **About**: hero strip, portrait placeholder, bio paragraphs, languages chip row, philosophy bullets, focus areas, CTA band.
- **Services**: 5 service cards (off-plan advisory, ready property sourcing, payment plan comparison, investment consultation, project catalog access) with icon + description + CTA.
- **Contact**: WhatsApp CTA card, short form (name/whatsapp/message), Instagram link, consultation prompt, office-hours note.

All three reuse Header/Footer and the same i18n strings.

## SEO

- Per-route `head()` with unique title (<60 chars) + description (<160), og:title/description, canonical relative.
- Semantic `<header>/<main>/<section>/<footer>`, single `<h1>` per page, descriptive `alt` strings.
- JSON-LD `RealEstateAgent` on homepage.

## Out of scope (explicitly skipped per spec)

- No blog, no dashboard, no backend, no auth, no payments.
- No dark-mode toggle.
- No localized URL routing — language switch is in-page (keeps demo simple).

## Build order

1. Add fonts in `__root.tsx`, extend `styles.css` tokens, install framer-motion.
2. Generate images (hero skyline, 5 project tiles, portrait, lead-capture bg, footer portrait, logo) — in parallel.
3. Build i18n provider + dictionaries.
4. Build Header / MobileHeader / MobileBottomBar / Footer.
5. Build 6 homepage sections + assemble `index.tsx`.
6. Build About / Services / Contact skeletons.
7. Verify build, screenshot via Playwright at desktop + mobile, sanity-check RTL by toggling.
