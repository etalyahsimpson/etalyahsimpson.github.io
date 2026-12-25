# Etalyah Simpson · Engineering Portfolio

The public portfolio website of **Etalyah Simpson**, a software and AI engineer in
Philadelphia, PA working across software and AI engineering, full-stack
development, agentic coding, AI evaluation, and software security, and the
founder of Atlanai AI (<https://atlanai.net>).

- **Production site:** <https://etalyahsimpson.github.io/>
- **GitHub profile:** <https://github.com/etalyahsimpson>
- **Contact:** Gmail compose icon (pre-addressed to `etalyahsimpson.tech@gmail.com`) plus the owner-confirmed current LinkedIn profile `https://www.linkedin.com/in/etaly-queen/`; the raw address is never displayed as visible text on the site

## What this repository contains

A static Next.js (App Router) portfolio with real deep-linkable routes for six
engineering projects (four published public repositories, one in progress, and
the proprietary-codebase Atlanai AI case study linked to its live website), a
publications index, an in-portfolio reading page for the BECBarrier research
manuscript, and an independent technical report cross-link:

| Route | Content |
| --- | --- |
| `/` | Hero with the owner's approved portrait, About, expertise, projects, research, experience, roadmap, education, contact |
| `/about/` | Positioning, quick facts, and ORCID research link |
| `/skills/` | Skills grouped by engineering purpose |
| `/experience/` | Seven role records across six employers (Founder at Atlanai AI first) with expandable details |
| `/projects/` | Project overview and repository discovery |
| `/projects/atlanai-ai/` | Atlanai AI case study (idea-to-product collaboration platform; live website, proprietary source) |
| `/projects/policyguard-ai/` | PolicyGuard AI case study (AI response evaluation workbench) |
| `/projects/vendorlens-ai/` | VendorLens AI case study (supplier entity resolution) |
| `/projects/becbarrier/` | BECBarrier case study (BEC investigation and payment-change safeguarding) with its research publication companion |
| `/projects/ripplegate/` | RippleGate case study (API compatibility and release verification) |
| `/projects/nourishrelay/` | NourishRelay case study (food recovery logistics, in progress) |
| `/publications/` | Research publication index: Breaking the BEC Fraud Chain (Version 1.0 technical report) and the independent technical report, each with evidence, publication status, citation, and resources |
| `/publications/becbarrier/` | Dedicated reading page: approved publication banner, manuscript record, and a read-only 97-page PDF viewer for the verified public manuscript |
| `/roadmap/` | Planned long-form initiatives |
| `/education/` | Degrees and ongoing PhD status with month/year dates |
| `/certifications/` | Certifications with years |
| `/contact/` | Contact via Gmail compose and the current LinkedIn profile |

The complete route map with verification steps lives in [`docs/ROUTE_MAP.md`](docs/ROUTE_MAP.md).
The technical report itself is published separately at
<https://etalyahsimpson.github.io/ai-software-verification-and-assurance/>; this
portfolio links to that site and never hosts a copy of the PDF. The BECBarrier
manuscript is streamed read-only from its verified, commit-pinned public source in
<https://github.com/etalyahsimpson/BECBarrier-Research-Publication>; no copy of
that PDF is hosted here either.

## Stack

- **Next.js 16 (App Router) with static export** served by GitHub Pages from the user-site root
- **React 19**, **TypeScript 5 (strict)**, **Tailwind CSS 4**
- **Playfair Display** and **Manrope** variable fonts bundled locally (no runtime font requests)
- **PDF.js (pdfjs-dist)** bundled locally in `public/pdfjs/` for the read-only
  manuscript viewer on `/publications/becbarrier/`
- **Playwright** end-to-end tests against the exported static output
- **Node.js 22 LTS** with a committed `package-lock.json`

## Build and test

```bash
npm ci                 # install exactly from the lockfile
npm run lint           # ESLint (next/core-web-vitals + typescript)
npm run typecheck      # tsc --noEmit
npm run test           # content + privacy + punctuation verification of the source
npm run build:static   # resolve deployment target, next build (output: export), .nojekyll
npm run verify:export  # verify assets, links, metadata, privacy in out/
npm run test:e2e:static  # Playwright suite against out/ on a plain static server
npm run serve:static   # serve out/ at http://127.0.0.1:4173 for manual inspection
```

The static export is root-hosted: for this user-site repository, `NEXT_PUBLIC_BASE_PATH`
always resolves to the empty string (see `scripts/build-static.sh`).

## Deployment

A single GitHub Actions workflow, [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml),
builds, verifies, and deploys `out/` to GitHub Pages on every push to `main`. All quality
gates (lint, typecheck, content/privacy checks, export verification, Playwright E2E) must
pass before the artifact is published.

## Design system

Dark-first: every first visit renders a midnight-navy palette (`#080F1E`
canvas, layered deep-navy surfaces, champagne-gold accents) that mirrors the
owner's LinkedIn banner. The homepage hero sets the name in the bundled
Playfair Display serif as the largest element on the page, followed by the
professional title in gold sans and the competency lines. A visible,
keyboard-accessible toggle switches to a coordinated warm linen light mode
(`#E7E0D1` canvas, `#F5EFE3` ivory cards, dark-bronze accents; never
white-dominant); the choice persists across routes and reloads through a
pre-paint bootstrap that prevents theme flashes. Tokens, typography, and
component behavior are documented in [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md).

## Content provenance and privacy

- Professional facts are authored from the owner's private CV; the CV itself is never
  published, committed, or offered to visitors in any form.
- Gmail (pre-addressed compose) is the direct-contact method on the site and the owner-confirmed
  current LinkedIn profile is the only LinkedIn destination; raw addresses are never rendered as
  visible text. No phone numbers, messaging widgets, or contact forms exist anywhere in this
  repository. The previous LinkedIn account is not linked or named anywhere.
- Exactly two owner-approved photographs are used (homepage hero and About); no other
  photos of people exist on the site.
- Project technology badges and metrics are verified against the linked public
  repositories before publishing. See [`docs/CONTENT_PROVENANCE.md`](docs/CONTENT_PROVENANCE.md).

## Repository layout

```text
src/app/            App Router pages (one folder per route), sitemap, robots, icons
src/components/     Header/footer, homepage sections, project cards, UI primitives, PDF reader
src/content/        Typed content registry (single source of truth for all pages)
src/lib/            URL helpers and metadata factory
src/fonts/          Bundled Playfair Display and Manrope variable fonts (woff2) plus the Playfair OFL licence
public/             Portraits (approved), project screenshots, brand art, publication banner, PDF.js runtime, previews
scripts/            build-static.sh, serve-static.mjs, verify-content.mjs, verify-export.mjs, generate-previews.mjs
tests/              Playwright suites (routes, privacy, contact presentation, copy links, copy deterrence, responsive, metadata, project covers, publications research, first-person voice, theme, design system)
docs/               Architecture, design system, provenance, route map, QA docs
```

© Etalyah Simpson. Portfolio site content is authored work; project facts cite their
public repositories.
