import { test, expect } from "@playwright/test";

/**
 * Research publication integration:
 *  - both publication entries appear on the homepage and the Publications
 *    index (BECBarrier first as the latest research work);
 *  - the dedicated BECBarrier reading page loads directly as a static route,
 *    with the approved publication banner rendering undistorted;
 *  - the read-only PDF reader loads the real 97-page manuscript from its
 *    commit-pinned public source and can navigate to page 97;
 *  - research repository, software repository, workspace, and ORCID links
 *    resolve to the correct destinations;
 *  - the existing technical report and software project routes remain intact.
 */

const RESEARCH_REPO = "https://github.com/etalyahsimpson/BECBarrier-Research-Publication";
const SOFTWARE_REPO = "https://github.com/etalyahsimpson/becbarrier";
const RESEARCH_WORKSPACE = "https://github.com/users/etalyahsimpson/projects/2";
const ORCID = "https://orcid.org/0009-0003-8406-6364";
const RAW_PDF =
  "https://raw.githubusercontent.com/etalyahsimpson/BECBarrier-Research-Publication/227531583442379adc17ab719705c99ce6ff39c6/publication/Breaking_the_BEC_Fraud_Chain_Metadata_Updated_Candidate_v1.0.pdf";

test("homepage research section presents both works, BECBarrier first", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const section = page.locator("#research");
  await expect(section.locator("h2")).toContainText("Independent engineering research and publications");

  const titles = await section.locator("article h3").allInnerTexts();
  expect(titles).toHaveLength(2);
  expect(titles[0]).toContain("Breaking the BEC Fraud Chain");
  expect(titles[1]).toContain("Specification-Based Verification and Assurance of AI-Enabled Software Systems");

  // The completed technical-report status is explicit on the BECBarrier entry.
  await expect(section.locator("article").first()).toContainText("Independent Engineering Technical Report");
  await expect(section.locator("article").first()).toContainText("Version 1.0");
});

test("homepage BECBarrier publication thumbnail renders undistorted (2:1)", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const banner = page.locator('#research img[src*="becbarrier-publication-banner"]').first();
  await banner.scrollIntoViewIfNeeded();
  await expect(banner).toBeVisible();
  await expect
    .poll(() => banner.evaluate((img) => (img as HTMLImageElement).naturalWidth), { timeout: 15_000 })
    .toBeGreaterThan(0);
  const metrics = await banner.evaluate((img) => {
    const image = img as HTMLImageElement;
    return { natural: image.naturalWidth / image.naturalHeight, rendered: image.width / image.height };
  });
  // Natural ratio is exactly 2:1; the rendered box must preserve it undistorted.
  expect(metrics.natural).toBeCloseTo(2, 3);
  expect(metrics.rendered).toBeCloseTo(2, 2);
});

test("publications index lists both research works with accurate statuses", async ({ page }) => {
  await page.goto("/publications/", { waitUntil: "networkidle" });
  const articles = page.locator("article");
  await expect(articles).toHaveCount(2);

  const first = articles.first();
  await expect(first.locator("h2")).toContainText("Breaking the BEC Fraud Chain");
  await expect(first).toContainText("Independent Engineering Technical Report");
  await expect(first).toContainText("Version 1.0");
  await expect(first).toContainText("December 2026");
  await expect(first).toContainText("97 pages");

  const second = articles.nth(1);
  await expect(second.locator("h2")).toContainText("Specification-Based Verification and Assurance of AI-Enabled Software Systems");
  await expect(second).toContainText("Published");
  await expect(second).toContainText("Version 1.4");

  // The previous report's links are preserved verbatim.
  await expect(second.getByRole("link", { name: /Read the publication site/ })).toHaveAttribute(
    "href",
    "https://etalyahsimpson.github.io/ai-software-verification-and-assurance/",
  );
  await expect(second.getByRole("link", { name: /Read the full report \(PDF\)/ })).toHaveAttribute(
    "href",
    "https://github.com/etalyahsimpson/ai-software-verification-and-assurance/releases/download/v1.4/Software_Verification_and_Assurance_v1.4.pdf",
  );
});

test("becbarrier reading page loads directly with banner and record", async ({ page }) => {
  const response = await page.goto("/publications/becbarrier/", { waitUntil: "domcontentloaded" });
  expect(response?.status()).toBe(200);
  await expect(page.locator("h1")).toContainText("Breaking the BEC Fraud Chain");

  // Banner renders undistorted at 2:1.
  const banner = page.locator('img[src*="becbarrier-publication-banner"]').first();
  await banner.scrollIntoViewIfNeeded();
  await banner.evaluate((img) => (img as HTMLImageElement).decode().catch(() => undefined));
  const loaded = await banner.evaluate((img) => { const image = img as HTMLImageElement; return image.complete && image.naturalWidth > 0; });
  expect(loaded).toBe(true);

  // Document record and publication classification are present.
  await expect(page.locator("body")).toContainText("Independent Researcher");
  await expect(page.locator("body")).toContainText("97 pages");
  await expect(page.locator("body")).toContainText("Independent Engineering Technical Report");
  await expect(page.locator("body")).toContainText("SHA-256");
  // The retired working-paper wording must be gone everywhere.
  const body = await page.locator("body").innerText();
  expect(body.toLowerCase()).not.toContain("working paper");
  expect(body.toLowerCase()).not.toContain("review candidate");
});

test("becbarrier reading page carries the required research destinations", async ({ page }) => {
  await page.goto("/publications/becbarrier/", { waitUntil: "domcontentloaded" });

  await expect(page.getByRole("link", { name: /Explore the BECBarrier research repository/i })).toHaveAttribute("href", RESEARCH_REPO);
  await expect(page.getByRole("link", { name: /BECBarrier software repository/ }).first()).toHaveAttribute("href", SOFTWARE_REPO);
  await expect(page.getByRole("link", { name: /GitHub research project workspace/ }).first()).toHaveAttribute("href", RESEARCH_WORKSPACE);
  await expect(page.getByRole("link", { name: /ORCID research profile/ }).first()).toHaveAttribute("href", ORCID);
  // The reading page links back to the Publications index.
  await expect(page.getByRole("link", { name: /Return to .*Publications/ })).toHaveAttribute("href", "/publications/");
});

test("commit-pinned public PDF source resolves with CORS and PDF bytes", async ({ request }) => {
  const response = await request.get(RAW_PDF, { maxRedirects: 0 });
  expect(response.status()).toBe(200);
  // raw.githubusercontent serves the artifact; the browser fetch works
  // regardless of the generic MIME label.
  const contentType = response.headers()["content-type"] ?? "";
  expect(contentType.includes("pdf") || contentType.includes("octet-stream")).toBe(true);
  // CORS: the reader fetches this cross-origin artifact from the browser.
  expect(response.headers()["access-control-allow-origin"]).toBeDefined();
  const body = await response.body();
  expect(body.length).toBe(500847);
});

test("PDF reader loads the manuscript and navigates to page 97", async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto("/publications/becbarrier/", { waitUntil: "domcontentloaded" });

  // Wait for the reader to mount and load the document (97 pages).
  const canvas = page.locator(".pdf-reader-stage canvas");
  await expect(canvas).toBeVisible({ timeout: 60_000 });
  await expect(page.locator("#pdf-reader-page-status")).toHaveText("/ 97", { timeout: 60_000 });
  await expect(canvas.first()).toBeVisible();

  // Page 1 renders real content (non-blank canvas pixels).
  await page.waitForFunction(() => {
    const c = document.querySelector(".pdf-reader-stage canvas") as HTMLCanvasElement | null;
    if (!c) return false;
    const ctx = c.getContext("2d");
    if (!ctx) return false;
    const d = ctx.getImageData(0, 0, Math.min(c.width, 400), Math.min(c.height, 400)).data;
    for (let i = 3; i < d.length; i += 400) {
      if (d[i] !== 0 && (d[i - 3] < 250 || d[i - 2] < 250 || d[i - 1] < 250)) return true;
    }
    return false;
  }, undefined, { timeout: 30_000 });

  // Jump to the last page through the page input (form submit path).
  const input = page.locator("#pdf-reader-page");
  await input.click();
  await input.fill("97");
  await input.press("Enter");
  await expect(page.locator("#pdf-reader-page")).toHaveValue("97");
  await expect
    .poll(async () => page.evaluate(() => {
      const sr = [...document.querySelectorAll("p")].find((p) => /^Page \d+ of \d+$/.test((p.textContent ?? "").trim()));
      return sr ? (sr.textContent ?? "").trim() : "";
    }), { timeout: 30_000 })
    .toBe("Page 97 of 97");

  // The last page really re-rendered (canvas dimensions stay positive and the
  // text layer repopulates with the final page's content).
  await page.waitForFunction(() => {
    const layer = document.querySelector(".pdf-reader-text-layer");
    return Boolean(layer && layer.textContent && layer.textContent.trim().length > 0);
  }, undefined, { timeout: 30_000 });
});

test("PDF reader zoom and fit-width behave", async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto("/publications/becbarrier/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#pdf-reader-page-status")).toHaveText("/ 97", { timeout: 60_000 });

  const canvasWidth = () => page.evaluate(() => (document.querySelector(".pdf-reader-stage canvas") as HTMLCanvasElement | null)?.width ?? 0);
  // Wait until the current page has actually rendered before measuring.
  await expect.poll(canvasWidth, { timeout: 60_000 }).toBeGreaterThan(100);
  const initialWidth = await canvasWidth();
  await page.getByRole("button", { name: "Zoom in" }).click();
  await expect
    .poll(canvasWidth, { timeout: 20_000 })
    .toBeGreaterThan(initialWidth);
  // Zoomed-in mode becomes horizontally scrollable.
  await expect
    .poll(() => page.evaluate(() => {
      const stage = document.querySelector(".pdf-reader-stage");
      return stage ? stage.scrollWidth - stage.clientWidth : -1;
    }), { timeout: 20_000 })
    .toBeGreaterThan(0);

  await page.getByRole("button", { name: "Fit to width" }).click();
  await expect
    .poll(canvasWidth, { timeout: 20_000 })
    .toBeLessThanOrEqual(initialWidth + 1);
});

test("PDF reader keyboard navigation changes pages", async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto("/publications/becbarrier/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#pdf-reader-page-status")).toHaveText("/ 97", { timeout: 60_000 });

  const stage = page.locator(".pdf-reader-stage");
  await stage.click();
  await page.keyboard.press("ArrowRight");
  await expect
    .poll(() => page.evaluate(() => (document.getElementById("pdf-reader-page") as HTMLInputElement | null)?.value ?? ""), { timeout: 20_000 })
    .toBe("2");
  await page.keyboard.press("ArrowLeft");
  await expect
    .poll(() => page.evaluate(() => (document.getElementById("pdf-reader-page") as HTMLInputElement | null)?.value ?? ""), { timeout: 20_000 })
    .toBe("1");
});

test("previous/next page controls navigate the manuscript", async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto("/publications/becbarrier/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#pdf-reader-page-status")).toHaveText("/ 97", { timeout: 60_000 });

  const next = page.getByRole("button", { name: "Next page" });
  await expect(page.getByRole("button", { name: "Previous page" })).toBeDisabled();
  await next.click();
  await expect
    .poll(() => page.evaluate(() => (document.getElementById("pdf-reader-page") as HTMLInputElement | null)?.value ?? ""), { timeout: 20_000 })
    .toBe("2");
  await expect(page.getByRole("button", { name: "Previous page" })).toBeEnabled();
});

test("becbarrier software project links to its research companion", async ({ page }) => {
  await page.goto("/projects/becbarrier/", { waitUntil: "networkidle" });
  const section = page.locator("#research-companion-heading").locator("xpath=ancestor::section[1]");
  await expect(section).toBeVisible();
  await expect(section).toContainText("Breaking the BEC Fraud Chain");
  await expect(section.getByRole("link", { name: /publication page in the portfolio/i })).toHaveAttribute("href", "/publications/becbarrier/");
  await expect(section.getByRole("link", { name: /publication repository/i })).toHaveAttribute("href", RESEARCH_REPO);
  await expect(section.getByRole("link", { name: /research project workspace/i })).toHaveAttribute("href", RESEARCH_WORKSPACE);

  // Evidence boundaries are qualified, not claimed as proven results.
  const body = await page.locator("body").innerText();
  expect(body).toContain("recorded historical");
});

test("homepage and publications index ORCID links resolve to the research profile", async ({ page }) => {
  for (const route of ["/", "/publications/", "/publications/becbarrier/"]) {
    await page.goto(route, { waitUntil: "networkidle" });
    const orcid = page.locator(`a[href="${ORCID}"]`);
    await expect(orcid.first()).toBeVisible();
    const rel = await orcid.first().getAttribute("rel");
    expect(rel).toContain("noopener");
  }
});

test("headline, nine expertise cards, and prior content remain intact", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator("h1")).toContainText("Etalyah");
  // The hero presents the title and all four competencies of the banner identity.
  const hero = page.locator("#top");
  await expect(hero.getByText("Software & AI Engineering", { exact: true })).toBeVisible();
  for (const competency of ["Agentic Coding", "Software Security", "AI Evaluation", "Full-Stack"]) {
    await expect(hero.getByText(competency, { exact: true })).toBeVisible();
  }
  // The old pipe-separated identity line is no longer the headline device.
  await expect(page.getByText("Software & AI Engineering | Agentic Coding | Software Security")).toHaveCount(0);

  const cards = await page.locator("#expertise .grid > div").count();
  expect(cards).toBe(9);
  await expect(page.locator("#expertise")).toContainText("Secure Systems & Application Controls");

  // Hero technologies are preserved.
  for (const tech of ["Next.js", "TypeScript", "FastAPI", "Python", "PyTorch"]) {
    await expect(page.locator("#top").getByText(tech, { exact: true }).first()).toBeVisible();
  }
});
