import { test, expect, type Page } from "@playwright/test";

/**
 * Core route matrix: every required route must return 200 on a fresh context,
 * render its heading, load all images, and produce no console errors.
 */

const ROUTES: { path: string; heading: RegExp }[] = [
  { path: "/", heading: /Etalyah/i },
  { path: "/about/", heading: /Software and AI engineering/i },
  { path: "/skills/", heading: /Skills grouped by engineering purpose/i },
  { path: "/experience/", heading: /roles, exact titles, honest scope/i },
  { path: "/projects/", heading: /Engineering work, documented with evidence/i },
  { path: "/projects/atlanai-ai/", heading: /Atlanai AI/i },
  { path: "/projects/policyguard-ai/", heading: /PolicyGuard AI/i },
  { path: "/projects/vendorlens-ai/", heading: /VendorLens AI/i },
  { path: "/projects/becbarrier/", heading: /BECBarrier/i },
  { path: "/projects/ripplegate/", heading: /RippleGate/i },
  { path: "/projects/nourishrelay/", heading: /NourishRelay/i },
  { path: "/publications/", heading: /Independent engineering publications/i },
  { path: "/publications/becbarrier/", heading: /Breaking the BEC Fraud Chain/i },
  { path: "/roadmap/", heading: /Long-form initiatives/i },
  { path: "/education/", heading: /Formal education/i },
  { path: "/certifications/", heading: /Cloud architecture/i },
  { path: "/contact/", heading: /Email is the best way/i },
];

const consoleErrors: string[] = [];
async function captureConsoleErrors(page: Page) {
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => consoleErrors.push(String(error)));
}

for (const route of ROUTES) {
  test(`route ${route.path} renders`, async ({ page }) => {
    await captureConsoleErrors(page);
    const response = await page.goto(route.path, { waitUntil: "networkidle" });
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1").first()).toBeVisible();
    await expect(page.locator("h1").first()).toContainText(route.heading);
  });
}

test("every image on every route loads", async ({ page }) => {
  await captureConsoleErrors(page);
  for (const route of ROUTES) {
    await page.goto(route.path, { waitUntil: "networkidle" });
    const images = page.locator("img");
    const count = await images.count();
    for (let i = 0; i < count; i += 1) {
      const image = images.nth(i);
      // Lazy-loaded images below the fold only load once scrolled into
      // view; scroll each image into view and wait for its decode.
      await image.scrollIntoViewIfNeeded();
      await image.evaluate((el) => (el as HTMLImageElement).decode().catch(() => undefined));
      const complete = await image.evaluate((img) => { const image = img as HTMLImageElement; return image.complete && image.naturalWidth > 0; });
      expect(complete, `broken image on ${route.path} at index ${i}`).toBe(true);
    }
  }
});

test("no console errors across the site", async ({ page }) => {
  await captureConsoleErrors(page);
  for (const route of ROUTES) {
    await page.goto(route.path, { waitUntil: "networkidle" });
  }
  expect(consoleErrors).toEqual([]);
});

test("project deep links open directly and refresh safely", async ({ page }) => {
  const titles: Record<string, string> = {
    "atlanai-ai": "Atlanai AI",
    "policyguard-ai": "PolicyGuard AI",
    "vendorlens-ai": "VendorLens AI",
    becbarrier: "BECBarrier",
    ripplegate: "RippleGate",
    nourishrelay: "NourishRelay",
  };
  for (const [slug, title] of Object.entries(titles)) {
    await page.goto(`/projects/${slug}/`);
    await expect(page.locator("h1")).toContainText(title);
    await page.reload();
    await expect(page.locator("h1")).toBeVisible();
    expect(page.url()).toContain(`/projects/${slug}/`);
  }
});

test("homepage navigation reaches project case study and back", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "View PolicyGuard AI case study" }).first().click();
  await expect(page).toHaveURL(/\/projects\/policyguard-ai\/$/);
  await expect(page.locator("h1")).toContainText("PolicyGuard AI");
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await page.goForward();
  await expect(page).toHaveURL(/\/projects\/policyguard-ai\/$/);
});

test("homepage founder section links the Atlanai AI case study and website", async ({ page }) => {
  await page.goto("/");
  const caseStudyLink = page.locator("#atlanai").getByRole("link", { name: "Read the case study" });
  await expect(caseStudyLink).toBeVisible();
  await caseStudyLink.click();
  await expect(page).toHaveURL(/\/projects\/atlanai-ai\/$/);
  await expect(page.locator("h1")).toContainText("Atlanai AI");
  await page.goBack();
  const websiteLink = page.locator("#atlanai").getByRole("link", { name: "Visit the Atlanai AI website (opens in new tab)" });
  await expect(websiteLink).toHaveAttribute("href", "https://atlanai.net");
});

test("hero carries the founder line with the company website link", async ({ page }) => {
  await page.goto("/");
  const founderLine = page.getByText("Founder, Atlanai AI").first();
  await expect(founderLine).toBeVisible();
  const visit = page.getByRole("link", { name: "Visit Atlanai AI (opens in new tab)" }).first();
  await expect(visit).toHaveAttribute("href", "https://atlanai.net");
});

test("breadcrumb returns to projects overview", async ({ page }) => {
  await page.goto("/projects/becbarrier/");
  await page.getByRole("link", { name: "Projects" }).first().click();
  await expect(page).toHaveURL(/\/projects\/$/);
});

test("hero shows the approved official portrait", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator('img[alt*="black blazer"]').first();
  await expect(hero).toBeVisible();
  const box = await hero.boundingBox();
  expect(box?.width ?? 0).toBeGreaterThan(100);
});

test("about section shows the approved smiling portrait", async ({ page }) => {
  await page.goto("/");
  const smiling = page.locator('img[alt*="smiling"]').first();
  await expect(smiling).toBeVisible();
});
