# Design System

## Signature

Dark-first and mature: a midnight-navy canvas with layered deep-navy panels
and restrained champagne-gold accents is the default for every first visit,
mirroring the owner's LinkedIn banner identity. A visible, keyboard-accessible
toggle switches to a warm linen light mode that is never white-dominant. Depth
comes from fine steel-navy borders, deep navy shadows and a quiet metallic
sheen on primary fills: never pure black, neon glows, glassmorphism, generic
cybersecurity imagery, or low-contrast text.

## Theme behavior

- The server-rendered default is `<html data-theme="dark">` on every route,
  regardless of OS color preference.
- A tiny inline pre-paint bootstrap in `src/app/layout.tsx` restores a stored
  visitor choice from `localStorage` (`etalyah-theme`) before first paint, so
  there is no flash of the wrong theme.
- The header toggle updates `data-theme` and persists the choice across routes
  and reloads; `suppressHydrationWarning` on `<html>` keeps hydration safe.
- The `theme-color` metadata follows the active theme (`#080F1E` dark,
  `#E7E0D1` light).
- All colors below are CSS custom properties; Tailwind CSS 4 consumes them
  through `@theme inline`, so every component follows the active theme
  automatically.

## Color tokens (CSS custom properties, `src/app/globals.css`)

### Dark theme (default): `:root, [data-theme="dark"]`

| Token | Value | Use |
| --- | --- | --- |
| `--page` | `#080F1E` | Midnight-navy canvas |
| `--section` | `#0C1728` | Alternating deep-navy section background |
| `--surface` | `#101D31` | Card body |
| `--surface-raised` | `#142238` | Elevated, interactable layer |
| `--surface-soft` | `#0E1929` | Quiet panel and skill group |
| `--primary` | `#DDB675` | Champagne-gold buttons, links, selected indicators |
| `--primary-strong` | `#E8CC96` | Hover and emphasis on dark surfaces |
| `--primary-soft` | `#2A2116` | Dark-bronze highlight backgrounds |
| `--text` | `#F5EFE3` | Warm-ivory primary text |
| `--text-muted` | `#B8C1CF` | Secondary text |
| `--border` | `#22324B` | Separators and card borders |
| `--on-primary` | `#0C1728` | Deep-navy ink on champagne-gold fills |
| `--focus` | `#F0D9A8` | Visible keyboard focus state |
| `--success` | `#74D3AF` | Muted success and technical indicator |
| `--primary-sheen` | `#E9CC98 - #DDB675 - #CFA463` | Restrained metallic fill for primary buttons |

### Light theme (visitor-selected): `[data-theme="light"]`

| Token | Value | Use |
| --- | --- | --- |
| `--page` | `#E7E0D1` | Warm-linen canvas (deliberately not white) |
| `--section` | `#EDE7D9` | Alternating section background |
| `--surface` | `#F5EFE3` | Warm-ivory card body |
| `--surface-raised` | `#FAF6EC` | Elevated, interactable layer |
| `--surface-soft` | `#F0EADD` | Quiet panel and skill group |
| `--primary` | `#6E4D14` | Dark-bronze buttons, links, selected indicators |
| `--primary-strong` | `#5F4512` | Hover and contrast-safe emphasis |
| `--primary-soft` | `#EAD9B5` | Champagne-tint highlight backgrounds |
| `--text` | `#0C1728` | Deep-navy body and title text |
| `--text-muted` | `#4A5768` | Legible secondary text |
| `--border` | `#C9BDA5` | Separators and card borders |
| `--on-primary` | `#FFFFFF` | Text on solid bronze fills |
| `--focus` | `#5F4512` | Visible keyboard focus state |
| `--success` | `#236B4E` | Muted success and technical indicator |
| `--primary-sheen` | `#7C5A1E - #6E4D14 - #604210` | Restrained metallic fill for primary buttons |

Tokens are exposed to Tailwind CSS 4 through `@theme inline` (for example
`bg-page`, `text-ink`, `border-line`, `bg-primary`).

Contrast notes (WCAG 2.x relative luminance, computed for the values above):
in dark mode `--text` on `--page` is 16.7:1, `--text-muted` is at least 8.8:1
on every surface, `--primary` is at least 8.4:1, and `--on-primary` on
`--primary` is 9.4:1. In light mode `--text` on `--page` is 13.7:1,
`--text-muted` is at least 5.6:1, and the bronze `--primary` is at least 5.5:1 on every surface (5.2:1
even over the hero's 8% champagne haze), so the few elements that set text in
plain `--primary` (the hero title and its bullet separators) stay AA at every
size; `--on-primary` on `--primary` is 7.7:1. All text combinations satisfy
WCAG AA (4.5:1). Borders are
decorative hairlines (about 1.4-1.6:1); interactive controls rely on text
contrast, not on the border alone, and the focus ring (`--focus`) is 6.8:1 or
better.

## Typography

- **Display family:** Playfair Display variable (weight range 400-900), subset
  to Latin, bundled locally as woff2 via `next/font/local` (registered under the
  family name `playfair` and the CSS variable `--font-playfair`; SIL Open Font
  License, `src/fonts/Playfair-Display-OFL.txt`), with Georgia and Times New
  Roman fallbacks. Exposed as the Tailwind `font-display` token.
- **Text family:** Manrope variable (200-800), bundled locally as woff2 via
  `next/font/local` (family `manrope`, variable `--font-manrope`). System sans
  fallbacks, mono system stack for code.
- **Hero name (primary heading):** `clamp(3.25rem, 9vw, 6.75rem)`, weight 700,
  line height 0.96, tracking 0.02em, uppercase, `--text` ivory in one
  consistent colour (never split). One word per line, so the name is the
  largest element on the page at every width.
- **Professional title (secondary heading):** `clamp(0.95rem, 4.5vw, 1.5rem)`,
  weight 800, tracking 0.12em, uppercase, Manrope in `--primary` champagne
  gold, flanked by gold hairlines.
- **Competency lines (third level):** `clamp(0.7rem, 1.55vw, 0.9rem)`, weight
  700, tracking 0.12em, uppercase, `--text` ivory with gold bullets, one line
  each at every supported width.
- **Page titles:** `clamp(2.1rem, 4.6vw, 3.6rem)`, weight 600, Playfair
  Display; long manuscript titles use `clamp(1.9rem, 4vw, 2.9rem)`.
- **Hero introduction:** 17px, 1.7 line height, `--ink-muted`.
- **Eyebrows:** 11px, 700, uppercase, `0.16em` letter spacing, `--primary-strong`.

The fluid sizes were chosen from the real glyph widths of the bundled faces
(Playfair Display 700: "Etalyah" is 4.67 em; Manrope 800: "Software & AI
Engineering" is 14.46 em and "Agentic Coding • Software Security" is 20.34 em,
before letter spacing) and are enforced by `tests/design-system.spec.ts` at
320, 360, 390, 430, 768, 1024, 1280 and 1440 px.

## Layout

- Max content width 1180px; 16px mobile gutters, 24-32px desktop gutters.
- 8px spacing rhythm; section padding `py-16` (mobile) to `py-24` (desktop).
- Hero: single column on mobile (text first, portrait below), a `1.12fr /
  0.88fr` two-column grid from 1024px with the introduction and actions
  beside the portrait.
- Cards: 1.125-2rem radius, 1px `--line` border, layered soft navy shadows,
  200ms hover lift (`translateY(-2px)` plus deeper shadow and a gold-mixed
  border).
- Metallic accents: `.metallic` applies the `--primary-sheen` gradient to
  primary buttons and highlighted anchors; `.gold-rule` is the hairline that
  fades at both ends under page heroes.

## Portraits

Two owner-approved photographs, used exactly once each at full size, plus one
square avatar derived from the official portrait (crop and resize only, no
retouching) that serves as the small identity mark:

| Asset | Source | Placement | Treatment |
| --- | --- | --- | --- |
| `/images/etalyah-hero.webp` | `Portfolio-official(img).jpeg` (972x1323), left edge cropped to remove background distractions | Homepage hero, right column | Champagne-gold frame (`border-primary/35`, `--surface-raised` to `--section` fill, 1.6rem radius) with an inner gold hairline ring, `aspect-[4/5]`, `object-cover`, `object-position: center 30%`, priority load |
| `/images/etalyah-about.webp` | `Portfolio-Smiley(img).jpeg` (573x756), uncropped | Homepage About (left column) and `/about/` | Neutral card frame with a gold corner accent, `aspect-[3/4]`, `object-position: center 28%`, lazy load |
| `/images/etalyah-avatar.webp` | Face-centered square crop of `Portfolio-official(img).jpeg` (full width, eyes near mid-frame, headroom above the hair), 320x320 | Header and footer identity mark beside the site name (32-36px) | Gold keyline on a champagne-tint fill, `rounded-[26%]`, `object-cover`, no animation |

All files are re-encoded with EXIF/device metadata stripped. The browser
favicon set (`src/app/icon.png` 32x32 and `src/app/apple-icon.png` 180x180) is
generated from the same avatar crop, so the tab icon, home-screen icon, and
header mark show the same face. There is no carousel, slideshow, lightbox, or
additional photograph anywhere on the site.

## Motion

150-250ms easing for hover and disclosure transitions. Native `<details>` for
expandable experience roles. Card hover lifts 2px with a deeper navy shadow.
Technology badges have no looping or one-shot animation: on fine-pointer hover
only, the border takes a gold mix, the fill moves to `--surface` and the label
turns `--primary-strong`. All transitions are disabled under
`prefers-reduced-motion: reduce` while hover and focus styling remain. The
same media query collapses all transitions and disables smooth scrolling.

## Accessibility

- Semantic landmarks (`header`, `nav`, `main`, `footer`), skip link, one `h1` per page.
- All interactive elements have visible `:focus-visible` rings (`--focus`).
- Mobile menu: `aria-expanded` toggle, Escape to close, focus returned to the toggle,
  non-modal (never traps keyboard users), closes on navigation and outside click.
- External links carry `target="_blank" rel="noopener noreferrer"` and screen-reader
  suffixes on icon-only controls.
- Icons are inline SVG with `aria-hidden` or descriptive `aria-label`.
- Decorative hero hairlines and background fields are `aria-hidden`; the hero
  heading is a real `h1` with its words in normal mixed case in the DOM, so the
  uppercase styling is presentational only.
