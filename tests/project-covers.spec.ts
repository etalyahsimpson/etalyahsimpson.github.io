import { test, expect } from "@playwright/test";

/**
 * Approved project cover regression for the two project discovery surfaces
 * (the homepage "Selected engineering projects" grid and the /projects/
 * overview): every card must present its approved cover artwork
 * (/projects/<slug>/portfolio-thumbnail.png) as the dominant, full-width
 * visual at natural proportions, with the correct status pill in the
 * metadata row (never overlaid on the artwork), no legacy banner or
 * application screenshot in the card media, and a working case-study click
 * target. Case studies must keep the approved artwork AND the authentic
 * repository banner and application overview. The three newest routes stay
 * overflow free across the supported viewport widths.
 */

const PROJECTS = [
  {
    slug: "atlanai-ai",
    title: "Atlanai AI",
    status: "Live Website",
    banner: "/projects/atlanai-ai/atlanai-banner.png",
    overview: "/projects/atlanai-ai/atlanai-overview.png",
  },
  {
    slug: "policyguard-ai",
    title: "PolicyGuard AI",
    status: "Published",
    banner: "/projects/policyguard-ai/policyguard-banner.svg",
    overview: "/projects/policyguard-ai/policyguard-overview.png",
  },
  {
    slug: "vendorlens-ai",
    title: "VendorLens AI",
    status: "Published",
    banner: "/projects/vendorlens-ai/vendorlens-banner.svg",
    overview: "/projects/vendorlens-ai/vendorslens-overview.png",
  },
  {
    slug: "becbarrier",
    title: "BECBarrier",
    status: "Published",
    banner: "/projects/becbarrier/becbarrier-hero.svg",
    overview: "/projects/becbarrier/becbarrier-overview.png",
  },
  {
    slug: "ripplegate",
    title: "RippleGate",
    status: "Published",
    banner: "/projects/ripplegate/ripplegate-banner.svg",
    overview: "/projects/ripplegate/ripplegate-overview.png",
  },
  {
    slug: "nourishrelay",
    title: "NourishRelay",
    status: "In Progress",
    banner: "/projects/nourishrelay/nourishrelay-banner.png",
    overview: "/projects/nourishrelay/nourishrelay-overview.png",
  },
];

const COVER_WIDTH = 1672;
const COVER_HEIGHT = 941;
const COVER_RATIO = COVER_HEIGHT / COVER_WIDTH;
const SURFACES = ["/", "/projects/"];
const WIDTHS = [320, 360, 390, 768, 1024, 1280, 1440];

async function cardFor(page: import("@playwright/test").Page, project: (typeof PROJECTS)[number]) {
  return page
    .locator("article")
    .filter({
      has: page.getByRole("heading", { level: 3, name: project.title, exact: true }),
    })
    .first();
}

async function decodeImage(
  locator: import("@playwright/test").Locator,
) {
  await locator.scrollIntoViewIfNeeded();
  await locator.evaluate((el) => (el as HTMLImageElement).decode().catch(() => undefined));
  const loaded = await locator.evaluate((img) => {
    const image = img as HTMLImageElement;
    return image.complete && image.naturalWidth > 0;
  });
  expect(loaded, "image did not decode").toBe(true);
}

for (const surface of SURFACES) {
  const surfaceName = surface === "/" ? "homepage" : "projects overview";

  for (const project of PROJECTS) {
    test(`cover binding for ${project.slug} on ${surfaceName}`, async ({ page }) => {
      await page.goto(surface, { waitUntil: "networkidle" });

      const card = await cardFor(page, project);
      await card.scrollIntoViewIfNeeded();
      await expect(card).toBeVisible();

      // The card media is exactly one image: the approved cover.
      const images = card.locator("img");
      expect(await images.count(), "card must show exactly one media image").toBe(1);

      const cover = images.first();
      await decodeImage(cover);

      // The approved cover file is the rendered source, not a legacy banner,
      // application screenshot, social preview, or another project's artwork.
      expect(await cover.getAttribute("src")).toBe(
        `/projects/${project.slug}/portfolio-thumbnail.png`,
      );
      const natural = await cover.evaluate((img) => {
        const image = img as HTMLImageElement;
        return { width: image.naturalWidth, height: image.naturalHeight };
      });
      expect(natural.width).toBe(COVER_WIDTH);
      expect(natural.height).toBe(COVER_HEIGHT);

      // No legacy media stack remains in the discovery card.
      expect(await card.getByText("Application preview").count()).toBe(0);

      // The cover fills the inner card width at natural proportions.
      const imgBox = await cover.boundingBox();
      const cardBox = await card.boundingBox();
      const innerWidth = (cardBox?.width ?? 0) - 2; // 1px border each side
      expect(Math.abs((imgBox?.width ?? 0) - innerWidth)).toBeLessThanOrEqual(1.5);
      const renderedRatio = (imgBox?.height ?? 0) / (imgBox?.width ?? 1);
      expect(Math.abs(renderedRatio - COVER_RATIO)).toBeLessThanOrEqual(0.02);

      // Correct status pill in the metadata area, never on top of the artwork.
      const pill = card.locator("span.rounded-full", { hasText: project.status }).first();
      await expect(pill).toBeVisible();
      const pillBox = await pill.boundingBox();
      const overlapsArtwork =
        pillBox !== null &&
        imgBox !== null &&
        pillBox.y < imgBox.y + imgBox.height &&
        pillBox.y + pillBox.height > imgBox.y &&
        pillBox.x < imgBox.x + imgBox.width &&
        pillBox.x + pillBox.width > imgBox.x;
      expect(overlapsArtwork, "status pill must not cover the artwork").toBe(false);

      // The media keeps its internal case-study click target and keyboard focus.
      const mediaLink = card.locator("a").first();
      expect(await mediaLink.getAttribute("href")).toBe(`/projects/${project.slug}/`);
      await mediaLink.evaluate((el) => el instanceof HTMLElement && el.focus());
      const focused = await mediaLink.evaluate(
        (el) => document.activeElement === el && el instanceof HTMLAnchorElement,
      );
      expect(focused, "media link must be keyboard focusable").toBe(true);
      await mediaLink.click();
      await expect(page).toHaveURL(new RegExp(`/projects/${project.slug}/$`));
      await expect(page.locator("h1")).toContainText(project.title);
    });
  }
}

for (const width of WIDTHS) {
  for (const surface of SURFACES) {
    test(`cover proportional fit and no overflow at ${width}px on ${surface}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(surface, { waitUntil: "networkidle" });

      for (const project of PROJECTS) {
        const card = await cardFor(page, project);
        const cover = card.locator("img").first();
        await decodeImage(cover);
        const box = await cover.boundingBox();
        expect(box?.width ?? 0, `cover must fill inner width for ${project.slug}`).toBeGreaterThan(0);
        const renderedRatio = (box?.height ?? 0) / (box?.width ?? 1);
        expect(
          Math.abs(renderedRatio - COVER_RATIO),
          `cover ratio for ${project.slug} at ${width}px`,
        ).toBeLessThanOrEqual(0.02);
      }

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(1);
    });
  }
}

test("desktop grid keeps the existing three-column layout at 1280px", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/projects/", { waitUntil: "networkidle" });

  // Document-absolute positions (boundingBox is viewport-relative and shifts
  // with scrolling, so measure via getBoundingClientRect plus scroll offsets).
  const positions = [];
  for (const project of PROJECTS) {
    const card = await cardFor(page, project);
    const pos = await card.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return { x: rect.x + window.scrollX, y: rect.y + window.scrollY, width: rect.width };
    });
    positions.push({ slug: project.slug, pos });
  }

  // Three columns on the first row: three distinct left edges, one shared top.
  const firstRowY = positions[0].pos.y;
  const thirdY = positions[2].pos.y;
  const fourthY = positions[3].pos.y;
  expect(Math.abs(firstRowY - thirdY)).toBeLessThanOrEqual(1);
  expect(fourthY - firstRowY).toBeGreaterThan(50);

  const firstRowColumns = new Set(positions.slice(0, 3).map((entry) => Math.round(entry.pos.x)));
  expect(firstRowColumns.size, "first row must span three distinct columns").toBe(3);
});

for (const project of PROJECTS) {
  test(`case study ${project.slug} keeps approved cover and authentic media`, async ({ page }) => {
    await page.goto(`/projects/${project.slug}/`, { waitUntil: "networkidle" });

    // Approved cover artwork, large and fully decoded.
    const cover = page.locator(`img[src="/projects/${project.slug}/portfolio-thumbnail.png"]`).first();
    await decodeImage(cover);
    const natural = await cover.evaluate((img) => {
      const image = img as HTMLImageElement;
      return { width: image.naturalWidth, height: image.naturalHeight };
    });
    expect(natural.width).toBe(COVER_WIDTH);
    expect(natural.height).toBe(COVER_HEIGHT);
    expect(await cover.isVisible()).toBe(true);

    // Authentic repository banner and application overview both remain.
    const banner = page.locator(`img[src="${project.banner}"]`).first();
    await decodeImage(banner);
    await expect(banner).toBeVisible();

    const overview = page.locator(`img[src="${project.overview}"]`).first();
    await decodeImage(overview);
    await expect(overview).toBeVisible();

    // Captions distinguish illustrative artwork from the real application.
    const bodyText = (await page.locator("main").innerText().catch(() => page.locator("body").innerText())).toLowerCase();
    expect(bodyText).toContain("application screenshot");
    expect(bodyText).toContain("not an application screenshot");
  });
}

for (const width of WIDTHS) {
  for (const route of ["/publications/", "/projects/ripplegate/", "/projects/nourishrelay/"]) {
    test(`no horizontal overflow at ${width}px on ${route}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route, { waitUntil: "networkidle" });
      await expect(page.locator("h1")).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `horizontal overflow at ${width}px on ${route}`).toBeLessThanOrEqual(1);
    });
  }
}
