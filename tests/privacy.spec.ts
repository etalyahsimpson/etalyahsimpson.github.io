import { test, expect } from "@playwright/test";

/**
 * Privacy contract, asserted on every route:
 *  - no telephone links or phone-like text
 *  - no WhatsApp / messenger / chat widgets
 *  - no CV/résumé viewer, link, or download control
 *  - Gmail compose (pre-addressed) is the primary direct-contact mechanism and
 *    the owner-confirmed current LinkedIn profile
 *    (https://www.linkedin.com/in/etaly-queen/) is the ONLY permitted LinkedIn
 *    destination; former-profile references must be absent everywhere.
 *  - The Atlanai AI case study is a proprietary-codebase project: it may link
 *    only its public website (https://atlanai.net) and must never link a
 *    repository, and no other surface may reference a private repository.
 */

const ALL_ROUTES = [
  "/",
  "/about/",
  "/skills/",
  "/experience/",
  "/projects/",
  "/projects/atlanai-ai/",
  "/projects/policyguard-ai/",
  "/projects/vendorlens-ai/",
  "/projects/becbarrier/",
  "/projects/ripplegate/",
  "/projects/nourishrelay/",
  "/publications/",
  "/publications/becbarrier/",
  "/roadmap/",
  "/education/",
  "/certifications/",
  "/contact/",
];

const CURRENT_LINKEDIN = "https://www.linkedin.com/in/etaly-queen/";
// The ONLY .pdf links permitted anywhere on the site are the versioned release
// asset of the approved independent technical report and the public BECBarrier
// v1.0 manuscript (its GitHub blob view; the commit-pinned raw source is the
// same verified artifact the reader streams). A CV download, a local report
// PDF, or any other document link remains forbidden.
const APPROVED_PUBLICATION_PDFS = new Set([
  "https://github.com/etalyahsimpson/ai-software-verification-and-assurance/releases/download/v1.4/Software_Verification_and_Assurance_v1.4.pdf",
  "https://github.com/etalyahsimpson/BECBarrier-Research-Publication/blob/main/publication/Breaking_the_BEC_Fraud_Chain_Metadata_Updated_Candidate_v1.0.pdf",
  "https://raw.githubusercontent.com/etalyahsimpson/BECBarrier-Research-Publication/227531583442379adc17ab719705c99ce6ff39c6/publication/Breaking_the_BEC_Fraud_Chain_Metadata_Updated_Candidate_v1.0.pdf",
]);

const PHONE_LIKE = /(?:\+\s*1[\s.-]?)?\(?\b[2-9]\d{2}\)?[\s.-]?\d{3}[\s.-]?\d{4}\b/;

for (const route of ALL_ROUTES) {
  test(`privacy holds on ${route}`, async ({ page }) => {
    await page.goto(route, { waitUntil: "networkidle" });
    const body = await page.locator("body").innerText();

    expect(body, `phone-like text on ${route}`).not.toMatch(PHONE_LIKE);
    expect(body.toLowerCase(), `whatsapp mention on ${route}`).not.toContain("whatsapp");
    expect(body.toLowerCase(), `chat widget mention on ${route}`).not.toContain("chat with us");

    const telLinks = await page.locator('a[href^="tel:"], a[href^="sms:"]').count();
    expect(telLinks, `tel/sms link on ${route}`).toBe(0);

    const messagingLinks = await page
      .locator('a[href*="wa.me"], a[href*="whatsapp"], a[href*="messenger.com"]')
      .count();
    expect(messagingLinks, `messaging link on ${route}`).toBe(0);

    // Every LinkedIn anchor must be exactly the owner-confirmed current profile.
    const linkedinLinks = page.locator('a[href*="linkedin.com/in/"]');
    const linkedinCount = await linkedinLinks.count();
    for (let i = 0; i < linkedinCount; i += 1) {
      const href = await linkedinLinks.nth(i).getAttribute("href");
      expect(href, `LinkedIn destination on ${route} at index ${i}`).toBe(CURRENT_LINKEDIN);
    }

    const cvControls = await page
      .locator('a[href*="cv" i], a[href*="resume" i], a[href$=".docx" i], a[href*="drive.google" i], a[href*="docs.google" i]')
      .count();
    expect(cvControls, `CV access control on ${route}`).toBe(0);

    // Every .pdf anchor must be an approved public publication artifact; a
    // CV download or local report PDF link stays forbidden.
    const pdfLinks = page.locator('a[href$=".pdf" i]');
    const pdfCount = await pdfLinks.count();
    for (let i = 0; i < pdfCount; i += 1) {
      const href = await pdfLinks.nth(i).getAttribute("href");
      expect(
        APPROVED_PUBLICATION_PDFS.has(href ?? ""),
        `PDF destination on ${route} at index ${i}`,
      ).toBe(true);
    }

    const iframes = await page.locator("iframe").count();
    expect(iframes, `embedded viewer on ${route}`).toBe(0);

    // Source-code privacy: no surface anywhere may reference an Atlanai
    // repository. The case study links only the public company website.
    const atlanaiRepoLinks = await page
      .locator('a[href*="github.com"i][href*="atlanai"i]')
      .count();
    expect(atlanaiRepoLinks, `Atlanai repository link on ${route}`).toBe(0);
  });
}

test("Atlanai AI case study links only the public website", async ({ page }) => {
  await page.goto("/projects/atlanai-ai/", { waitUntil: "networkidle" });
  const main = page.locator("main");
  // The Visit website action resolves to the official company site (its
  // accessible name is the full aria-label).
  const visit = main.getByRole("link", { name: /Visit the Atlanai AI website/i }).first();
  await expect(visit).toBeVisible();
  await expect(visit).toHaveAttribute("href", "https://atlanai.net");
  // No repository action may exist inside the case study body (the shared
  // header and footer legitimately link the GitHub profile and the public
  // projects of the other kind).
  const repositoryButtons = await main.getByRole("link", { name: /repository/i }).count();
  expect(repositoryButtons).toBe(0);
  const githubLinks = await main.locator('a[href*="github.com"]').count();
  expect(githubLinks).toBe(0);
  // The source-privacy statement is present.
  await expect(page.locator("body")).toContainText("source code is proprietary");
});

test("Atlanai AI case study separates implemented from planned capabilities", async ({ page }) => {
  await page.goto("/projects/atlanai-ai/", { waitUntil: "networkidle" });
  const body = await page.locator("body").innerText();
  // The section heading renders uppercase through the eyebrow styling.
  expect(body.toLowerCase()).toContain("planned capabilities");
  // The planned block must state the boundaries explicitly.
  expect(body.toLowerCase()).toContain("not operational");
  // Implemented features are listed separately from the planned block.
  expect(body).toContain("Idea-planning wizard");
});

test("Gmail compose is the primary email action on the contact page", async ({ page }) => {
  await page.goto("/contact/");
  const gmail = page.locator('a[href^="https://mail.google.com/mail/?view=cm"]');
  await expect(gmail.first()).toBeVisible();
  const href = await gmail.first().getAttribute("href");
  expect(href).toBe("https://mail.google.com/mail/?view=cm&fs=1&to=etalyahsimpson.tech%40gmail.com");
  // The to= parameter must decode to the exact approved address.
  const to = new URL(href ?? "").searchParams.get("to");
  expect(to).toBe("etalyahsimpson.tech@gmail.com");
});

test("Atlanai AI enquiries reach the dedicated company mailbox in Gmail", async ({ page }) => {
  await page.goto("/contact/");
  const gmail = page
    .locator('a[href^="https://mail.google.com/mail/?view=cm"]')
    .filter({ hasText: /enquiries/i });
  await expect(gmail.first()).toBeVisible();
  const href = await gmail.first().getAttribute("href");
  const to = new URL(href ?? "https://mail.google.com/mail").searchParams.get("to");
  expect(to).toBe("etalyahsimpson@atlanai.net");
  // The company address is never rendered as visible text.
  await expect(gmail.first()).not.toContainText("@atlanai.net");
});

test("mailto fallback is present, labelled, and hides the address", async ({ page }) => {
  await page.goto("/contact/");
  const fallback = page.getByRole("link", { name: "Email in another app" });
  await expect(fallback).toBeVisible();
  const href = await fallback.getAttribute("href");
  expect(href).toBe("mailto:etalyahsimpson.tech@gmail.com");
  // The visible label must not leak the raw address.
  await expect(fallback).not.toContainText("@");
});

test("header carries a GitHub profile link", async ({ page }) => {
  await page.goto("/");
  const github = page.locator('header a[href="https://github.com/etalyahsimpson"]');
  await expect(github).toHaveCount(1);
  const rel = await github.getAttribute("rel");
  expect(rel).toContain("noopener");
});
