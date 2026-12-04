// Turns the Illustrator portrait export into a hover-reveal SVG.
// Each shape gets its real colour (--c), a grayscale twin (--g) and a
// colour-group class (.cN). Groups are revealed one after another on hover.
//
// Usage: node scripts/build-portrait.mjs [input] [output]
import { readFileSync, writeFileSync } from "node:fs";

const input = process.argv[2] ?? "public/masambu_emmanuel.svg";
const output = process.argv[3] ?? "public/images/masambu-portrait.svg";
const GROUPS = 10;

let svg = readFileSync(input, "utf8");

// class -> hex colour
const css = svg.match(/<style>([\s\S]*?)<\/style>/)[1];
const colorOf = {};
for (const [, sel, body] of css.matchAll(/\.([\w-]+)\s*\{\s*fill:\s*(#[0-9a-f]{3,6})\s*;?\s*\}/gi)) {
  colorOf[sel] = body.length === 4 ? "#" + [...body.slice(1)].map((c) => c + c).join("") : body.toLowerCase();
}

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (a) => "#" + a.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
const lum = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

// k-means over the palette, seeded by luminance quantiles (deterministic)
const palette = [...new Set(Object.values(colorOf))].map(rgb).sort((a, b) => lum(a) - lum(b));
let centers = Array.from({ length: GROUPS }, (_, k) => palette[Math.floor(((k + 0.5) / GROUPS) * palette.length)]);
const nearest = (p) => {
  let best = 0, bd = Infinity;
  centers.forEach((c, i) => {
    const d = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2;
    if (d < bd) {
      bd = d;
      best = i;
    }
  });
  return best;
};
for (let iter = 0; iter < 25; iter++) {
  const sums = centers.map(() => [0, 0, 0, 0]);
  for (const p of palette) {
    const s = sums[nearest(p)];
    s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; s[3]++;
  }
  centers = centers.map((c, i) => (sums[i][3] ? sums[i].slice(0, 3).map((v) => v / sums[i][3]) : c));
}
// reveal order: shadows first, highlights last
const order = centers.map((c, i) => [lum(c), i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i);
const rank = Object.fromEntries(order.map((g, r) => [g, r]));

let shapes = 0;
svg = svg.replace(/<(path|rect|polygon)([^>]*?)class="([\w-]+)"/g, (m, tag, pre, cls) => {
  const c = colorOf[cls];
  if (!c) return m;
  shapes++;
  const p = rgb(c);
  const y = Math.round(lum(p));
  return `<${tag}${pre}class="c${rank[nearest(p)]}" style="--c:${c};--g:${hex([y, y, y])}"`;
});

// Drop Illustrator's class sheet; keep the clip path working without classes.
svg = svg
  .replace(/<\?xml[^>]*>\s*/, "")
  .replace(/<!--[\s\S]*?-->\s*/g, "")
  .replace(/<style>[\s\S]*?<\/style>/, "<style>path,rect,polygon{fill:var(--g)}</style>")
  .replace('<rect class="st586"', '<rect fill="none"')
  .replace('<g class="st1798">', '<g clip-path="url(#clippath)">')
  .replace(/\n\s*/g, "");

writeFileSync(output, svg);
console.log(`${shapes} shapes, ${palette.length} colours -> ${GROUPS} groups -> ${output} (${(svg.length / 1024).toFixed(0)} KB)`);
