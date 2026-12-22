#!/usr/bin/env node
/**
 * Social preview image generator (1200 x 630, dark theme to match the
 * site's default appearance).
 *
 * Project cards are composed from each project's approved cover artwork
 * (the same asset served on the site). The home, experience, and expertise
 * cards are original typographic designs. No em dashes are used in any
 * rendered copy.
 *
 * Usage: node scripts/generate-previews.mjs   (run from the repo root)
 */
import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "public", "previews");

const W = 1200;
const H = 630;
const FONT = "Liberation Sans, DejaVu Sans, Arial, sans-serif";

const C = {
  page: "#17131F",
  page2: "#211B2C",
  text: "#F3EFF9",
  muted: "#C8BFD4",
  primary: "#B48BE8",
  primaryStrong: "#CBACF7",
  soft: "#3D2A54",
  border: "rgba(180,139,232,0.30)",
};

const escapeXml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function baseSvg(body) {
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${C.page}"/>
      <stop offset="1" stop-color="${C.page2}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.82" cy="0.12" r="0.65">
      <stop offset="0" stop-color="rgba(180,139,232,0.22)"/>
      <stop offset="1" stop-color="rgba(180,139,232,0)"/>
    </radialGradient>
    <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.1" fill="rgba(200,191,212,0.10)"/>
    </pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <rect width="${W}" height="${H}" fill="url(#dots)"/>
  ${body}
</svg>`;
}

function footer(leftText) {
  return `
  <line x1="36" y1="${H - 68}" x2="${W - 36}" y2="${H - 68}" stroke="${C.border}" stroke-width="1"/>
  <text x="36" y="${H - 38}" font-family="${FONT}" font-size="19" font-weight="bold" fill="${C.text}">${escapeXml(leftText)}</text>
  <text x="${W - 36}" y="${H - 38}" font-family="${FONT}" font-size="19" fill="${C.primary}" text-anchor="end">etalyahsimpson.github.io</text>`;
}

async function roundedContain(input, w, h, r) {
  const mask = Buffer.from(
    `<svg width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${r}" ry="${r}" fill="#fff"/></svg>`,
  );
  return sharp(input)
    .resize(w, h, { fit: "contain", background: { r: 23, g: 20, b: 32, alpha: 1 } })
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();
}

function frameRect(x, y, w, h, r) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="${C.border}" stroke-width="2"/>`;
}

async function projectCard({ name, thumbnail, out }) {
  // Center a tighter, proportionally matched art frame within the template
  // and maximize its usable height without colliding with the existing
  // footer, so the cover fills its frame with no lateral letterboxing.
  const meta = await sharp(thumbnail).metadata();
  const frameY = 34;
  const frameH = H - 34 - 84 - 16;
  const frameW = Math.round(frameH * (meta.width / meta.height));
  const frameX = Math.round((W - frameW) / 2);

  const base = baseSvg(`
    ${frameRect(frameX - 2, frameY - 2, frameW + 4, frameH + 4, 16)}
    ${footer(`Etalyah Simpson · ${name} case study`)}`);

  // Approved project branding artwork, contain-fitted whole (no cropping of
  // essential title content) into the matched frame: it fills edge to edge.
  const artBuf = await roundedContain(thumbnail, frameW, frameH, 14);

  await sharp(Buffer.from(base))
    .composite([{ input: artBuf, left: frameX, top: frameY }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT, out));
  console.log(`generated ${out}`);
}

async function homeCard() {
  const pills = ["Next.js", "TypeScript", "FastAPI", "Python", "PyTorch", "PostgreSQL"];
  let x = 36;
  const pillY = 452;
  const pillSvg = pills
    .map((label) => {
      const w = 26 + label.length * 12;
      const rect = `<rect x="${x}" y="${pillY}" width="${w}" height="46" rx="23" fill="rgba(61,42,84,0.85)" stroke="${C.border}"/>`;
      const text = `<text x="${x + w / 2}" y="${pillY + 29}" font-family="${FONT}" font-size="19" font-weight="bold" fill="${C.primaryStrong}" text-anchor="middle">${escapeXml(label)}</text>`;
      x += w + 14;
      return rect + text;
    })
    .join("\n  ");

  const body = `
  <text x="36" y="118" font-family="${FONT}" font-size="21" font-weight="bold" letter-spacing="6" fill="${C.primary}">ENGINEERING PORTFOLIO</text>
  <text x="34" y="228" font-family="${FONT}" font-size="82" font-weight="bold" fill="${C.text}">Etalyah <tspan fill="${C.primary}">Simpson</tspan></text>
  <text x="36" y="286" font-family="${FONT}" font-size="27" font-weight="bold" fill="${C.primaryStrong}">Software &amp; AI Engineering | Agentic Coding | Software Security</text>
  <text x="36" y="336" font-family="${FONT}" font-size="21" fill="${C.muted}">Philadelphia, PA · 4+ years professional experience · PhD student, Machine Learning / AI</text>
  <text x="36" y="398" font-family="${FONT}" font-size="20" fill="${C.muted}">Full-stack software development, model-backed services, and repository-level AI evaluation.</text>
  ${pillSvg}
  ${footer("Etalyah Simpson · Software & AI Engineering, Agentic Coding & Software Security")}`;

  await sharp(Buffer.from(baseSvg(body))).png({ compressionLevel: 9 }).toFile(path.join(OUT, "etalyah-home.png"));
  console.log("generated etalyah-home.png");
}

async function experienceCard() {
  const roles = [
    { company: "Handshake AI", title: "Software Engineer: Repository-Level AI Evaluation", period: "Dec 2026 - Present" },
    { company: "Handshake AI", title: "AI Trainer & Software Engineering Evaluation", period: "Oct 2026 - Nov 2026" },
    { company: "9series Inc", title: "Full-Stack / AI Engineer", period: "Mar 2026 - Present" },
    { company: "Altana AI", title: "Machine Learning Engineer", period: "May 2024 - Feb 2026" },
    { company: "InductEV", title: "Full-Stack Developer", period: "Jan 2024 - Mar 2024" },
    { company: "Hertz", title: "Full-Stack Developer, CRM System", period: "Jan 2022 - Nov 2023" },
  ];
  const rows = roles
    .map((role, i) => {
      const y = 176 + i * 62;
      return `
  <circle cx="46" cy="${y - 8}" r="5" fill="${C.primary}"/>
  <text x="70" y="${y}" font-family="${FONT}" font-size="22" font-weight="bold" fill="${C.text}">${escapeXml(role.company)}</text>
  <text x="70" y="${y + 26}" font-family="${FONT}" font-size="18" fill="${C.muted}">${escapeXml(role.title)}</text>
  <text x="${W - 36}" y="${y}" font-family="${FONT}" font-size="18" fill="${C.primaryStrong}" text-anchor="end">${escapeXml(role.period)}</text>`;
    })
    .join("");

  const body = `
  <text x="36" y="96" font-family="${FONT}" font-size="21" font-weight="bold" letter-spacing="6" fill="${C.primary}">CAREER</text>
  <text x="34" y="142" font-family="${FONT}" font-size="40" font-weight="bold" fill="${C.text}">Professional experience</text>
  ${rows}
  ${footer("Etalyah Simpson · Work experience")}`;

  await sharp(Buffer.from(baseSvg(body))).png({ compressionLevel: 9 }).toFile(path.join(OUT, "etalyah-experience.png"));
  console.log("generated etalyah-experience.png");
}

async function expertiseCard() {
  const groups = [
    "Software Engineering & Assurance",
    "Languages",
    "Frontend",
    "Backend & APIs",
    "AI & Machine Learning",
    "AI Evaluation",
    "Agentic Coding",
    "Testing",
    "Secure Systems & Application Controls",
    "Infrastructure & Data",
    "CRM & Integrations",
  ];
  // two rows of pills
  const rows = [groups.slice(0, 4), groups.slice(4, 7), groups.slice(7)];
  let y = 240;
  const pillSvg = rows
    .map((row) => {
      let x = 36;
      const rects = row
        .map((label) => {
          const w = 30 + label.length * 11.5;
          const rect = `<rect x="${x}" y="${y}" width="${w}" height="50" rx="25" fill="rgba(61,42,84,0.85)" stroke="${C.border}"/>`;
          const text = `<text x="${x + w / 2}" y="${y + 32}" font-family="${FONT}" font-size="20" font-weight="bold" fill="${C.primaryStrong}" text-anchor="middle">${escapeXml(label)}</text>`;
          x += w + 16;
          return rect + text;
        })
        .join("");
      y += 66;
      return rects;
    })
    .join("\n  ");

  const body = `
  <text x="36" y="112" font-family="${FONT}" font-size="21" font-weight="bold" letter-spacing="6" fill="${C.primary}">EXPERTISE</text>
  <text x="34" y="164" font-family="${FONT}" font-size="44" font-weight="bold" fill="${C.text}">Skills grouped by engineering purpose</text>
  ${pillSvg}
  ${footer("Etalyah Simpson · Expertise & skills")}`;

  await sharp(Buffer.from(baseSvg(body))).png({ compressionLevel: 9 }).toFile(path.join(OUT, "etalyah-portfolio.png"));
  console.log("generated etalyah-portfolio.png");
}

async function publicationCard({ input, out }) {
  // Social preview for a research publication with 2:1 approved artwork:
  // scale the full artwork to 1200x600 (exact aspect, no crop of the title)
  // and pad vertically to 1200x630 with the artwork's own edge color.
  const W2 = 1200, H2 = 630, artH = 600, pad = Math.round((H2 - artH) / 2);
  const { data, info } = await sharp(input).raw().toBuffer({ resolveWithObject: true });
  const w = info.width, ch = info.channels;
  const rowAvg = (y) => {
    let r = 0, g = 0, b = 0;
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * ch;
      r += data[i]; g += data[i + 1]; b += data[i + 2];
    }
    return [Math.round(r / w), Math.round(g / w), Math.round(b / w)];
  };
  const top = rowAvg(0);
  const bot = rowAvg(info.height - 1);
  const padColor = {
    r: Math.round((top[0] + bot[0]) / 2),
    g: Math.round((top[1] + bot[1]) / 2),
    b: Math.round((top[2] + bot[2]) / 2),
  };
  await sharp(input)
    .resize(W2, artH, { fit: "fill" })
    .extend({ top: pad, bottom: H2 - artH - pad, background: padColor })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT, out));
  console.log(`generated ${out} (padding rgb ${padColor.r},${padColor.g},${padColor.b})`);
}

const P = (p) => path.join(ROOT, "public", p);

await projectCard({
  name: "PolicyGuard AI",
  thumbnail: P("projects/policyguard-ai/portfolio-thumbnail.png"),
  out: "policyguard-ai.png",
});
await projectCard({
  name: "VendorLens AI",
  thumbnail: P("projects/vendorlens-ai/portfolio-thumbnail.png"),
  out: "vendorlens-ai.png",
});
await projectCard({
  name: "BECBarrier",
  thumbnail: P("projects/becbarrier/portfolio-thumbnail.png"),
  out: "becbarrier.png",
});
await projectCard({
  name: "RippleGate",
  thumbnail: P("projects/ripplegate/portfolio-thumbnail.png"),
  out: "ripplegate.png",
});
await projectCard({
  name: "NourishRelay",
  thumbnail: P("projects/nourishrelay/portfolio-thumbnail.png"),
  out: "nourishrelay.png",
});
await publicationCard({
  input: P("publications/becbarrier/becbarrier-publication-banner.webp"),
  out: "becbarrier-publication.png",
});
await homeCard();
await experienceCard();
await expertiseCard();
console.log("all previews generated.");
