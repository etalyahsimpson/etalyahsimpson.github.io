# Content Provenance

## Sources of truth

1. **Professional facts** (roles, titles, dates, education, certifications, skills,
   email, location) are authored from the owner's current private CV. The CV file
   itself is a private input: it is never committed to this repository, published
   to GitHub Pages, embedded, or offered for viewing or download in any format.
2. **Project facts** (problem, solution, architecture, features, metrics,
   technology lists) are taken from each project's committed case study, README,
   and CI evidence in its public repository, all inspected directly before
   publishing:
   - PolicyGuard AI: https://github.com/etalyahsimpson/policyguard-ai
   - VendorLens AI: https://github.com/etalyahsimpson/vendorlens-ai
   - BECBarrier: https://github.com/etalyahsimpson/becbarrier
   - RippleGate: https://github.com/etalyahsimpson/ripplegate
   - NourishRelay: https://github.com/etalyahsimpson/nourishrelay
3. **Publication facts** (title, subtitle, version, date, evidence, contribution
   and AI-assistance disclosure, PDF identity) come from the published report's
   public metadata at
   https://github.com/etalyahsimpson/ai-software-verification-and-assurance
   and its dedicated publication site
   https://etalyahsimpson.github.io/ai-software-verification-and-assurance/.
   The portfolio links to the released PDF; no copy of the report is hosted in
   this repository. No DOI, institutional affiliation, external peer review, or
   Google Scholar indexing is claimed.
4. **Photographs** are the two owner-authorized portraits described in
   `docs/DESIGN_SYSTEM.md`, plus one square avatar derived from the approved
   official portrait (crop and resize only, no retouching) that serves as the
   header/footer identity mark and the source of the favicon set. No other
   photos of people exist on the site.
5. **Project visuals** fall into two distinct, labeled categories:
   - Authentic repository media: each project's branded banner and interface
     screenshots, byte-identical copies fetched from the inspected public
     repositories (RippleGate media from `assets/`, NourishRelay interface views
     from `docs/assets/`). These carry factual captions. One derivation is
     documented here: the repository's RippleGate banner SVG self-clipped its
     own taglines at its 960-unit viewBox (measured text extents reach x=1030),
     so the site copy widens only the canvas and background rect to 1120x240
     with all content, coordinates, and colors unchanged. No text, branding,
     or imagery was edited; nothing is cropped.
   - Approved promotional artwork: the five `portfolio-thumbnail.png` files are
     owner-supplied illustrative branding covers (1672x941). They are displayed
     as labeled project branding, never described as application screenshots,
     and are the artwork source for the regenerated 1200x630 social previews.
     The NourishRelay banner is an approved padded contain-fit derivative of its
     promotional cover built on the site's dark background so no essential
     artwork is cropped.

## Verification of project claims

Every technology badge shown on this site was checked against the implementation
(manifests, source modules, CI workflows) in the linked repository. Metrics are
reproduced from each repository's own documented, CI-verified test runs:

- PolicyGuard AI: 163/163 Jest cases, 13/13 Playwright e2e, 51/51 Promptfoo
  assertions over a 32-scenario, 51-response corpus with 11 deterministic checks;
  the independent technical report separately documents 49/49 local core tests
  and 43/43 native schema validations.
- VendorLens AI: held-out F1 0.964 (vs 0.855 deterministic baseline) on the
  included synthetic benchmark; 82 backend tests; 9 Playwright flows.
- BECBarrier: T01-T18 acceptance matrix across pytest/Jest/Playwright; 26 workflow
  scenarios; 32 email fixtures; 40+ concurrency attempts.
- RippleGate: 145 pytest tests; controlled BLOCK and PASS walkthrough cases with
  two controlled pull requests (one breaking and correctly red, one compatible
  and green); repository-documented local and clean-clone verification.
- NourishRelay: implementation in progress; 9 committed pytest modules and a
  synthetic demonstration dataset. No measured outcomes are claimed.

Honesty constraints enforced in copy: the four published projects run locally
from their repositories with no public deployment, no commercial users, and no
customer data; NourishRelay is presented with its repository's own in-progress
status. VendorLens metrics are explicitly labeled as synthetic-benchmark
results. BECBarrier explicitly does not initiate bank transfers or guarantee
fraud prevention. PolicyGuard AI is described as directed AI-assisted
development, not personal code authorship. The ORCID iD is the public research
identifier (not a contact channel) and no Google Scholar profile or indexing
is claimed.

## Privacy contract

- Gmail (pre-addressed compose view, `https://mail.google.com/mail/?view=cm&fs=1&to=...`)
  is the single direct personal contact channel on the site; a standards-based
  `mailto:` fallback labelled "Email in another app" is kept for users unable to
  use Gmail. The raw address is never rendered as visible text.
- The owner-confirmed CURRENT LinkedIn profile
  (`https://www.linkedin.com/in/etaly-queen/`) is the only LinkedIn destination;
  the previous LinkedIn account is never linked, named, or shown, and an
  owner-approved transition notice appears in the contact areas.
- No telephone number, `tel:`/`sms:` link, WhatsApp integration, chat widget,
  messenger link, contact form, or third-party form exists anywhere in this
  repository. Automated checks (`scripts/verify-content.mjs`,
  `scripts/verify-export.mjs`, `tests/privacy.spec.ts`) enforce this on source,
  export, and rendered pages. The only PDF link permitted on the site is the
  approved external release asset of the independent technical report; a CV
  download or a local PDF document remains forbidden.
- The ORCID researcher profile (https://orcid.org/0009-0003-8406-6364) is linked
  as a public research identifier on the About, Publications, contact, and
  footer surfaces. It is not a messaging channel.
- The PhD is presented as ongoing study, never as a completed degree.
- Role titles match the CV exactly (no seniority inflation).

## Status labels

- The four completed public repositories are marked **Published**: public
  repositories with complete implementations and CI.
- NourishRelay is marked **In Progress**, matching its repository README; its
  case study distinguishes committed implementation from planned work and labels
  its interface views as repository-provided screenshots with synthetic data.
- The three roadmap initiatives are marked **Planned**: concept work with no
  repository links, no fake deadlines, and no shipped claims. The approximately
  18-week planning horizon is labeled as an owner-provided prospective estimate.
