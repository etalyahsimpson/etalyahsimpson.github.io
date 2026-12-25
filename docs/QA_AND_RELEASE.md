# QA and Release

## Quality gates (all must pass before deployment)

1. `npm run lint` - ESLint with `next/core-web-vitals` and TypeScript rules.
2. `npm run typecheck` - `tsc --noEmit` with strict settings.
3. `npm run test` (`scripts/verify-content.mjs`) - source-level gates:
   - no em dash (U+2014, `&mdash;`, `&#8212;`, `&#x2014;`) in authored copy;
   - no phone-like strings, `tel:`/`sms:`, WhatsApp/messenger links, and no
     LinkedIn-in links except the owner-approved current profile
     (`linkedin.com/in/etaly-queen/`);
   - no CV/résumé artifacts (docx/pdf/pages) anywhere in the tree;
   - every referenced asset exists in `public/`;
   - every route (including `/publications/` and the two new project routes)
     has a matching `page.tsx`;
   - project slugs unique with brand/preview assets present, with approved
     promotional thumbnails tracked separately from authentic screenshots;
   - only the two approved portraits under `public/images/`.
4. Secret scan in CI - committed files must not contain token patterns.
5. `npm run build:static` - user-site base-path resolution (empty for
   `etalyahsimpson.github.io`), Next.js static export, `.nojekyll`.
6. `npm run verify:export` (`scripts/verify-export.mjs`) - post-build gates:
   - every local URL in every generated HTML file resolves to a real file
     (traversal-protected, query/fragment-stripped, directory-index aware);
   - required routes (including `/publications/`, `/projects/atlanai-ai/`,
     `/projects/ripplegate/`, `/projects/nourishrelay/`), `404.html`,
     `sitemap.xml`, `.nojekyll`,
     non-empty previews, and both portraits exist;
   - every project case study references its authentic banner and overview,
     and all thirteen authentic project visuals are present and non-empty
     (the Atlanai AI entry contributes three live-website screenshots; its
     banner and cover are composed, labelled artwork);
   - no asset URL is prefixed with the repository name;
   - initial-HTML metadata (title, description, canonical, og:*, twitter:*)
     matches the expected per-route values; project routes use project-specific
     images;
   - no em dash, phone-like string, forbidden contact scheme, CV control, or
     carousel marker in any exported document; the only permitted `.pdf` link
     is the approved external publication release asset;
   - no standalone "Contribution and AI assistance", "AI assistance
     disclosure", or "Research integrity" section (and no `contribution-*`
     anchor) in any exported page, while publication status and methodology
     text remain;
   - machine-readable report at `scripts/verify-export-report.json`.
7. `npm run test:e2e:static` - Playwright against `out/` served by
   `scripts/serve-static.mjs` (plain static server, no SPA fallback). Requires
   the chromium build pinned by the lockfile (`npx playwright install
   --with-deps chromium`, as the workflow runs it):
   - every route returns 200 and renders its heading on a fresh context;
   - every image loads; no console errors anywhere;
   - project deep links open directly and survive refresh;
   - homepage navigation updates the address bar; Back/Forward works;
   - `Copy Project Link` copies the canonical HTTPS URL;
   - repository anchors point to the correct repos with safe rel/target;
   - privacy assertions on every route (no phone/tel/WhatsApp/CV, email-only,
     and every `.pdf` anchor equals the approved publication release URL);
   - first-person voice with truthful contribution language (PolicyGuard AI
     is described as directed AI-assisted development, never "I built"),
     seven-role experience record, publication page copy;
   - theme contract (`tests/theme.spec.ts`): midnight-navy dark default on
     every route, pre-paint bootstrap, warm linen light mode, persistence,
     keyboard-operable toggle, WCAG AA body contrast in both themes;
   - design-system contract (`tests/design-system.spec.ts`): the hero name is
     the display serif, uppercase, one colour and the largest text on the
     page; the title is gold sans and the competency lines smaller; every hero
     line stays on one line and inside its column at 320-1440 px; page titles
     use the display serif on all 17 routes; the removed disclosure sections
     stay absent while methodology and status text remain; the five focus
     areas render in order; token contrast is at least 4.5:1 in both themes;
   - research contract (`tests/publications-research.spec.ts`): both works
     listed, the BECBarrier reader loads the real 97-page manuscript, navigates
     to page 97, zooms, and the research and ORCID links resolve;
   - no horizontal overflow at 320/360/390/768/1024/1280/1440 px;
   - both portraits visible across mobile and desktop widths;
   - mobile menu opens, closes on Escape, restores focus;
   - initial-HTML metadata verified without hydration.

## Release sequence

1. All local gates pass on the intended commit.
2. Push `main` (never force-push).
3. `.github/workflows/deploy-pages.yml` runs the full matrix and deploys `out/`.
4. The workflow run for the final HEAD SHA must conclude `success`.
5. Post-deployment live checks against `https://etalyahsimpson.github.io/`:
   every route fetched unauthenticated (HTTP 200), initial HTML metadata parsed,
   every preview and portrait image fetched with an image content type, external
   repository links reachable, responsive spot checks, privacy re-assertions.
   The independent publication site
   `https://etalyahsimpson.github.io/ai-software-verification-and-assurance/`
   is a separate GitHub Pages project site and must remain reachable after the
   user-site deployment.

## Manual verification notes

- LinkedIn Post Inspector is an external, login-gated service; when it cannot be
  accessed, live OG metadata is verified by fetching the public HTML and images
  directly, and the LinkedIn check is reported as NOT TESTED rather than assumed.
