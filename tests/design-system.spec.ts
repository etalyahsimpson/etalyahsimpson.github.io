import { test, expect, type Page } from "@playwright/test";

/**
 * Design-system contract for the navy-and-gold identity:
 *  - the hero name is the largest text on the homepage, set in the bundled
 *    display serif, uppercase, in ONE consistent colour (never split);
 *  - the professional title follows in the bold sans face in champagne gold;
 *  - the competency lines stay smaller than the title and never wrap at any
 *    supported width (320 to 1440 px);
 *  - page titles across the site share the display serif;
 *  - the standalone "Contribution and AI assistance" / "Research integrity"
 *    sections no longer render anywhere, while methodology, evidence
 *    boundaries and publication status remain on the page;
 *  - both themes keep WCAG AA contrast for the text tokens.
 *
 * next/font registers the bundled faces under the family names "playfair"
 * (display serif, weight 400-900) and "manrope" (sans, weight 200-800); the
 * tests assert on those names and that the faces are actually loaded.
 */

const ROUTES = [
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

const WIDTHS = [320, 360, 390, 430, 768, 1024, 1280, 1440];
const GOLD = "rgb(221, 182, 117)";
const NAME_LINES = ["Etalyah", "Simpson"];
const COMPETENCY_LINES = ["Agentic Coding • Software Security", "AI Evaluation • Full-Stack"];

/** First family of a computed font-family list, unquoted and lowercased. */
const firstFamily = (family: string) =>
  family.split(",")[0].trim().replace(/^["']|["']$/g, "").toLowerCase();

async function styleOf(page: Page, selector: string) {
  return page.locator(selector).first().evaluate((el) => {
    const s = getComputedStyle(el);
    return {
      family: s.fontFamily,
      size: parseFloat(s.fontSize),
      lineHeight: parseFloat(s.lineHeight),
      transform: s.textTransform,
      color: s.color,
      weight: s.fontWeight,
    };
  });
}

test("hero name: display serif, uppercase, largest, one consistent colour", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/", { waitUntil: "networkidle" });

  const name = await styleOf(page, "#hero-heading");
  expect(firstFamily(name.family)).toBe("playfair");
  // The bundled face is loaded, not merely named ahead of the fallbacks.
  expect(await page.evaluate(() => document.fonts.check("700 1em playfair"))).toBe(true);
  expect(name.transform).toBe("uppercase");
  expect(name.weight).toBe("700");
  await expect(page.locator("#hero-heading")).toHaveText(/Etalyah\s+Simpson/);

  // Consistent colour: the ivory ink, and every span inside shares it.
  const ink = await page.evaluate(() => getComputedStyle(document.body).color);
  expect(name.color).toBe(ink);
  const spanColors = await page.locator("#hero-heading span").evaluateAll((els) =>
    els.map((el) => getComputedStyle(el).color),
  );
  expect(spanColors.length).toBe(2);
  expect(new Set(spanColors)).toEqual(new Set([ink]));

  // Largest text on the page: nothing in the hero out-sizes the name.
  const largest = await page.locator("#top").evaluate((root) => {
    let max = 0;
    let maxText = "";
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode();
    while (node) {
      const text = (node.textContent ?? "").trim();
      const el = node.parentElement as HTMLElement | null;
      node = walker.nextNode();
      if (!text || !el || el.closest("svg")) continue;
      const size = parseFloat(getComputedStyle(el).fontSize);
      if (size > max) {
        max = size;
        maxText = text;
      }
    }
    return { max, maxText };
  });
  expect(largest.max).toBe(name.size);
  expect(largest.maxText).toMatch(/^(Etalyah|Simpson)$/);
  expect(name.size).toBeGreaterThanOrEqual(96); // 6rem at desktop widths

  // Title and competencies: sans face, correct colours, clear size order.
  const title = await styleOf(page, "#top .hero-title");
  expect(firstFamily(title.family)).toBe("manrope");
  expect(title.family).not.toMatch(/playfair/i);
  expect(title.color).toBe(GOLD);
  expect(title.transform).toBe("uppercase");
  expect(title.size).toBeLessThan(name.size / 2);

  const competencies = await styleOf(page, "#top .hero-competencies");
  expect(firstFamily(competencies.family)).toBe("manrope");
  expect(competencies.size).toBeLessThan(title.size);
  expect(competencies.size).toBeGreaterThanOrEqual(11);
  const bulletColors = await page
    .locator("#top .hero-competencies span.text-primary")
    .evaluateAll((els) => els.map((el) => getComputedStyle(el).color));
  expect(bulletColors).toEqual([GOLD, GOLD]);
});

test("hero lines stay on one line and inside their column at every width", async ({ page }) => {
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    const name = await styleOf(page, "#hero-heading");
    const nameLines = await page.locator("#hero-heading span").evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect();
        return { text: (el.textContent ?? "").trim(), width: r.width, height: r.height };
      }),
    );
    expect(nameLines.map((l) => l.text)).toEqual(NAME_LINES);
    for (const line of nameLines) {
      // One rendered line per word (line box height equals a single line).
      expect(line.height, `name line "${line.text}" wraps at ${width}px`).toBeLessThan(name.size * name.lineHeight * 1.2);
    }
    const nameOverflow = await page.locator("#hero-heading").evaluate((el) => el.scrollWidth - el.clientWidth);
    expect(nameOverflow, `name overflows its column at ${width}px`).toBeLessThanOrEqual(1);

    const title = await styleOf(page, "#top .hero-title");
    const titleBox = await page.locator("#top .hero-title").evaluate((el) => el.getBoundingClientRect().height);
    expect(titleBox, `title wraps at ${width}px`).toBeLessThan(title.size * title.lineHeight + title.size * 0.2);
    await expect(page.locator("#top .hero-title")).toHaveText("Software & AI Engineering");

    const competencies = await styleOf(page, "#top .hero-competencies");
    const lines = await page.locator("#top .hero-competencies > span").evaluateAll((els) =>
      els.map((el) => ({ text: (el.textContent ?? "").replace(/\s+/g, " ").trim(), height: el.getBoundingClientRect().height })),
    );
    expect(lines.map((l) => l.text)).toEqual(COMPETENCY_LINES);
    for (const line of lines) {
      expect(line.height, `competency line "${line.text}" wraps at ${width}px`).toBeLessThan(
        competencies.size * competencies.lineHeight + competencies.size * 0.2,
      );
    }
  }
});

test("page titles across the site use the display serif", async ({ page }) => {
  for (const route of ROUTES) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    const h1 = page.locator("h1").first();
    await expect(h1).toBeVisible();
    const family = await h1.evaluate((el) => getComputedStyle(el).fontFamily);
    expect(firstFamily(family), `h1 font on ${route}`).toBe("playfair");
  }
});

test("standalone contribution and AI-assistance sections no longer render", async ({ page }) => {
  for (const route of ROUTES) {
    await page.goto(route, { waitUntil: "networkidle" });
    const text = await page.locator("body").innerText();
    expect(text, `disclosure heading on ${route}`).not.toMatch(/Contribution and AI assistance|AI assistance disclosure|Research integrity/i);
    await expect(page.locator("#contribution-heading, [id^='contribution-']")).toHaveCount(0);
    expect(text, `contribution record text on ${route}`).not.toMatch(/GLM-5\.3 \(Z\.ai\)/);
    expect(text, `repetitive AI-assistance commentary on ${route}`).not.toMatch(
      /human-directed, AI-assisted|autonomous AI-assisted|AI-assisted implementation/,
    );
  }
});

test("methodology, evidence boundaries and publication status remain on the research pages", async ({ page }) => {
  await page.goto("/publications/", { waitUntil: "networkidle" });
  const index = await page.locator("body").innerText();
  expect(index).toContain("Independent Engineering Technical Report");
  expect(index).toContain("Published");
  expect(index).toContain("My contribution was project-level conceptualization");
  expect(index).toContain("not an externally peer-reviewed paper or security certification");
  await expect(page.getByRole("heading", { name: "Citation" }).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "Engineering evidence" }).first()).toBeVisible();

  await page.goto("/publications/becbarrier/", { waitUntil: "domcontentloaded" });
  const reading = await page.locator("body").innerText();
  expect(reading).toContain("STRIDE threat modeling");
  expect(reading).toContain("Independent Engineering Technical Report");
  expect(reading).toContain("No DOI");
  // The retired working-paper wording must be fully absent.
  expect(reading.toLowerCase()).not.toContain("working paper");
  expect(reading.toLowerCase()).not.toContain("review candidate");
  await expect(page.getByRole("heading", { name: "How to cite this work" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Evidence and methodology" })).toBeVisible();

  // The software case study keeps its qualified evidence boundary.
  await page.goto("/projects/becbarrier/", { waitUntil: "networkidle" });
  expect(await page.locator("body").innerText()).toContain("recorded historical");
});

test("focus areas are organized around the five professional competencies", async ({ page }) => {
  await page.goto("/about/", { waitUntil: "networkidle" });
  const heading = page.getByRole("heading", { name: "What I bring to a team" });
  await expect(heading).toBeVisible();
  const titles = await heading
    .locator("xpath=following::ul[1]")
    .locator("li p:first-child")
    .allInnerTexts();
  expect(titles.map((t) => t.trim())).toEqual([
    "Software & AI Engineering",
    "Full-Stack Development",
    "Agentic Coding",
    "Software Security",
    "AI Evaluation & Software Assurance",
  ]);
  // Software security is presented as a complementary engineering competency.
  const securityCard = heading.locator("xpath=following::ul[1]").locator("li", { hasText: "Software Security" });
  await expect(securityCard).toContainText("not a separate cybersecurity specialization");
});

/** WCAG contrast for the active theme's tokens, resolved in the page itself. */
async function tokenContrast(page: Page, pairs: [string, string][]) {
  return page.evaluate((tokenPairs) => {
    const resolve = (token: string) => {
      const probe = document.createElement("span");
      probe.style.color = `var(${token})`;
      document.body.append(probe);
      const color = getComputedStyle(probe).color;
      probe.remove();
      return color;
    };
    const lum = (r: number, g: number, b: number) => {
      const ch = (c: number) => {
        const s = c / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
    };
    const parse = (color: string) => {
      const m = color.match(/rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)/);
      return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
    };
    const ratio = (fg: string, bg: string) => {
      const f = parse(fg);
      const b = parse(bg);
      if (!f || !b) return 0;
      const l1 = lum(f[0], f[1], f[2]);
      const l2 = lum(b[0], b[1], b[2]);
      const [hi, lo] = l1 >= l2 ? [l1, l2] : [l2, l1];
      return (hi + 0.05) / (lo + 0.05);
    };
    return tokenPairs.map(([fg, bg]) => ratio(resolve(fg), resolve(bg)));
  }, pairs);
}

test("design tokens keep WCAG AA contrast in both themes", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const pageToken = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--page").trim().toLowerCase());
  expect(pageToken).toBe("#080f1e");

  const pairs: [string, string][] = [
    ["--text-muted", "--surface-raised"],
    ["--text-muted", "--page"],
    ["--primary", "--surface-raised"],
    ["--primary-strong", "--primary-soft"],
    ["--text-muted", "--primary-soft"],
    ["--on-primary", "--primary"],
  ];
  for (const ratio of await tokenContrast(page, pairs)) {
    expect(ratio, "dark theme contrast").toBeGreaterThanOrEqual(4.5);
  }

  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  for (const ratio of await tokenContrast(page, pairs)) {
    expect(ratio, "light theme contrast").toBeGreaterThanOrEqual(4.5);
  }
});
