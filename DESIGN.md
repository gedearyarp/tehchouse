# TehcHouse Design System

> Source of truth for all visual decisions. Read this before touching any UI code.
> Approved mockup: `~/.gstack/projects/tehchouse/designs/design-system-20260511/v2/variant-A.png`
> Generated: 2026-05-11 | Status: APPROVED

---

## Brand Intent

**The feeling we're engineering:** "This team understands engineering AND business — and they look the part."

A visitor should land and immediately feel: serious technical capability + commercial awareness + modern taste. Not a freelancer's portfolio. Not a corporate brochure. A focused team that ships.

---

## Colors

### Core Palette

| Token | Hex | Usage |
|---|---|---|
| `--color-bg` | `#0D0D0D` | Page background base |
| `--color-surface` | `#111111` | Cards, nav background |
| `--color-surface-2` | `#1A1A1A` | Elevated surfaces, hover states |
| `--color-border` | `#222222` | Dividers, card borders |
| `--color-text-primary` | `#FFFFFF` | Headings, primary copy |
| `--color-text-secondary` | `#B0B0B0` | Subheadings, supporting copy |
| `--color-text-muted` | `#666666` | Labels, metadata, placeholders |
| `--color-accent` | `#E5641D` | Primary CTA, brand orange |
| `--color-accent-hover` | `#FF6B2B` | CTA hover state |
| `--color-accent-blue` | `#289ACC` | Secondary accents, tech labels |

### Background Treatment

The background is NOT a flat color. It is a layered composition:

```css
/* Layer 1 — base dark */
background-color: #0D0D0D;

/* Layer 2 — grain/noise texture (SVG or CSS) */
/* Overlay at ~8–12% opacity using mix-blend-mode: overlay */

/* Layer 3 — blue spotlight (cold, top-center) */
background: radial-gradient(ellipse 80% 50% at 50% -10%, rgba(40,154,204,0.22) 0%, transparent 70%);

/* Layer 4 — orange warmth (warm, bottom) */
background: radial-gradient(ellipse 60% 40% at 50% 110%, rgba(229,100,45,0.15) 0%, transparent 65%);
```

**Implementation pattern (Tailwind + CSS):**

```html
<!-- Wrapper on <body> or root layout -->
<div class="relative min-h-screen bg-[#0D0D0D] overflow-hidden">
  <!-- Grain texture overlay -->
  <div
    class="pointer-events-none fixed inset-0 z-0"
    style="
      background-image: url('/grain.svg');
      opacity: 0.09;
      mix-blend-mode: overlay;
    "
  />
  <!-- Blue spotlight -->
  <div
    class="pointer-events-none fixed inset-0 z-0"
    style="background: radial-gradient(ellipse 80% 50% at 50% -10%, rgba(40,154,204,0.22) 0%, transparent 70%);"
  />
  <!-- Orange warmth -->
  <div
    class="pointer-events-none fixed inset-0 z-0"
    style="background: radial-gradient(ellipse 60% 40% at 50% 110%, rgba(229,100,45,0.15) 0%, transparent 65%);"
  />
  <!-- Page content -->
  <div class="relative z-10">
    <!-- ... -->
  </div>
</div>
```

**Grain SVG** — save as `/public/grain.svg`:
```svg
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
  <filter id="noise">
    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
    <feColorMatrix type="saturate" values="0"/>
  </filter>
  <rect width="200" height="200" filter="url(#noise)" opacity="1"/>
</svg>
```

---

## Typography

### Typefaces

| Role | Family | Source |
|---|---|---|
| **Display / Heading** | Archivo (variable) | Google Fonts |
| **Body / UI** | DM Sans | Google Fonts |
| **Code / Technical** | Geist Mono | Vercel / npm |

**Next.js font loading** (`app/layout.tsx`):
```tsx
import { Archivo, DM_Sans } from 'next/font/google'
import localFont from 'next/font/local'

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  axes: ['wdth'], // enable variable width axis
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

// Geist Mono — install: npm i geist
import { GeistMono } from 'geist/font/mono'
```

### Type Scale

| Token | Size | Weight | Font | Line Height | Usage |
|---|---|---|---|---|---|
| `text-display` | 56–72px | 800 (ExtraBold) | Archivo | 1.05 | Hero headline |
| `text-h1` | 48px | 700 (Bold) | Archivo | 1.1 | Page titles |
| `text-h2` | 36px | 700 | Archivo | 1.15 | Section headings |
| `text-h3` | 24px | 600 | Archivo | 1.2 | Card headings |
| `text-label` | 11px | 600 | DM Sans | 1.2 | Section labels (ALL CAPS, 0.1em tracking) |
| `text-body` | 16px | 400 | DM Sans | 1.6 | Body copy |
| `text-body-sm` | 14px | 400 | DM Sans | 1.5 | Supporting copy |
| `text-mono` | 13px | 400 | Geist Mono | 1.4 | Code, technical tags |

**Section labels** (like "SERVICES" in the mockup):
```html
<p class="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#666666]">
  Services
</p>
```

---

## Spacing

Base unit: **8px**

| Token | Value | Usage |
|---|---|---|
| `space-1` | 8px | Tight inline gaps |
| `space-2` | 16px | Between list items |
| `space-3` | 24px | Between card elements |
| `space-4` | 32px | Section padding (inner) |
| `space-6` | 48px | Between components |
| `space-8` | 64px | Section gaps (mobile) |
| `space-12` | 96px | Section gaps (desktop) |
| `space-16` | 128px | Hero vertical rhythm |

---

## Layout

- **Max content width:** 1200px (`max-w-[1200px] mx-auto`)
- **Horizontal padding:** 24px mobile / 48px tablet / 64px desktop
- **Grid:** 12-column, gap 24px

### Nav

```
[Logo — left]                    [About · Services · Contact — right]
```

- Height: 64px
- Background: transparent over hero, `bg-[#111111]/80 backdrop-blur-sm` on scroll
- Logo: brand wordmark, no icon-only variant
- Links: `text-[14px] font-medium text-[#B0B0B0]`, hover → `#FFFFFF`
- No hamburger on desktop; shadcn Sheet on mobile

### Hero

```
[Section label — muted, uppercase]
[Headline — 2 lines max, white, Archivo ExtraBold]
[CTA button — left-aligned, orange, angular]
```

- Headline max width: 700px
- CTA positioned below headline, not centered

### Service Cards

```
// SERVICE NAME          (double-slash prefix, accent orange, mono font)
Short description line
```

- Layout: 2-column grid desktop, 1-column mobile
- No borders on the card itself — rely on spacing
- The `//` prefix is intentional brand texture

---

## Components

### CTA Button (Primary)

**Critical rule: NO rounded corners. `border-radius: 0`.** This is the defining angular quality of variant A.

```tsx
// Usage
<Button className="bg-[#E5641D] hover:bg-[#FF6B2B] text-white font-semibold
                   rounded-none px-6 py-3 text-[15px] tracking-wide
                   transition-colors duration-150">
  Get in touch
</Button>
```

Tailwind shorthand: `rounded-none` — never use `rounded`, `rounded-md`, etc. on primary CTAs.

### Secondary Links / Nav Links

```tsx
<a className="text-[14px] font-medium text-[#B0B0B0] hover:text-white transition-colors">
  About
</a>
```

### Section Dividers

Thin 1px line: `border-t border-[#222222]`

---

## Motion

Keep it minimal. This is not a portfolio with scroll animations — it's a conversion machine.

| Allowed | Not allowed |
|---|---|
| `transition-colors duration-150` on interactive elements | Scroll-triggered animations |
| `transition-opacity duration-200` on overlays | Parallax |
| Calendly embed fade-in | Page transitions |

Rule of thumb: if the animation serves the user (feedback, orientation), keep it. If it serves the designer (look at this), cut it.

---

## Imagery & Texture

- **Background grain:** SVG noise filter (see Colors section). Never a `.jpg` or `.png` for texture.
- **No stock photos** in v1. If imagery is needed, use real project screenshots or abstract geometric shapes in brand colors.
- **Logo:** Use as-is from Figma. Do not recreate or modify.

---

## shadcn/ui Integration

shadcn components must be overridden to match this system:

| Component | Override needed |
|---|---|
| `Button` | `rounded-none`, accent background |
| `Sheet` (mobile nav) | Dark background `#111111`, no default border-radius |
| `Input` (contact form) | `rounded-none`, border `#222222`, focus `#E5641D` ring |
| `Card` | Remove default shadow; use `border border-[#222222]` |

Global CSS overrides go in `app/globals.css`, not in component files.

---

## One CTA Per Page

**Non-negotiable rule from the design doc.** Every page has exactly one primary action. No exceptions.

| Page | CTA |
|---|---|
| Home (hero) | "Get in touch" → /contact |
| Contact | "Book a call" (Calendly embed) |
| Service page | "Get in touch" → /contact |
| Case study | "Talk to us about your project" → /contact |
| Confirmation | "See our work" → /work (or case study) |

---

## Decisions Log

| Decision | Rationale |
|---|---|
| Angular CTAs (no border-radius) | Differentiates from rounded agency sites; signals precision, not warmth |
| Grain texture background | Matches Figma brand poster treatment; avoids flat black dead-end |
| Blue + orange radial gradients | Taken directly from brand poster color palette; creates cinematic depth |
| Archivo for headings | Variable width axis allows tight bold display type without separate weight files |
| DM Sans for body | Geometric, clean, pairs well with Archivo without competing |
| `//` service label prefix | Brand texture observed in brand materials; makes service cards distinctive |
| No CMS in v1 | Delays first inquiry; blog takes 6–12 months to produce leads |
| Contact page built first | Highest-ROI page; warm leads need the booking flow before the hero |
| Home hero is a scroll-driven 3D story (2026-11) | Deliberate exception to the no-scroll-animation rule, home page only. Four chapters (Problem, Discovery, Build, Rollout) told with CSS 3D blocks. Blue = discovery, orange = launch; never both lit at once. Other pages keep minimal motion |
