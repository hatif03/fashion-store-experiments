import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";
import { geoContains, geoGraticule10, geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import { chromium } from "@playwright/test";

const require = createRequire(import.meta.url);
const world = require("world-atlas/countries-110m.json");

const stats = await fetch("https://stillform-sepia.vercel.app/api/stats").then((response) => {
  if (!response.ok) throw new Error(`stats ${response.status}`);
  return response.json();
});

const names = {
  IN: "India",
  US: "United States",
  FR: "France",
  AE: "UAE",
  CH: "Switzerland",
  NG: "Nigeria",
  GB: "Britain",
  CA: "Canada",
  ES: "Spain",
  UA: "Ukraine",
  PK: "Pakistan",
  SK: "Slovakia",
  ID: "Indonesia",
};

const funnel = [
  ["Visited", stats.funnel.find((step) => step.event === "any").visitors],
  ["Opened a piece", stats.funnel.find((step) => step.event === "product_viewed").visitors],
  ["Added to the bag", stats.funnel.find((step) => step.event === "piece_added").visitors],
  ["Started checkout", stats.funnel.find((step) => step.event === "checkout_started").visitors],
  ["Placed a demo order", stats.funnel.find((step) => step.event === "order_placed").visitors],
];
const visitors = funnel[0][1];
const countries = stats.totals.countries;
const cities = stats.totals.cities;
const devices = Object.fromEntries(stats.devices.map((row) => [row.device, row.visitors]));
const topCountries = stats.countries.slice(0, 5).map((row) => `${names[row.code] ?? row.code} ${row.visitors}`);

const mapWidth = 1088;
const mapHeight = 560;
const topology = world;
const countriesFc = feature(topology, topology.objects.countries);
const land = countriesFc.features.filter((country) => country.id !== "010");
const projection = geoNaturalEarth1().fitExtent(
  [
    [12, 18],
    [mapWidth - 12, mapHeight - 28],
  ],
  { type: "FeatureCollection", features: land },
);
const path = geoPath(projection);
const shapes = land.map((country, index) => ({
  id: country.id === undefined ? `shape-${index}` : String(country.id),
  d: path(country) ?? "",
  feature: country,
}));
const totals = new Map();
for (const place of stats.places) {
  const shape = shapes.find((candidate) => geoContains(candidate.feature, [place.lon, place.lat]));
  if (shape) totals.set(shape.id, (totals.get(shape.id) ?? 0) + place.visitors);
}
const busiest = Math.max(1, ...totals.values());
const largest = Math.max(1, ...stats.places.map((place) => place.visitors));
const landPaths = shapes
  .map((shape) => {
    const count = totals.get(shape.id) ?? 0;
    const share = count ? 0.25 + 0.75 * Math.sqrt(count / busiest) : 0;
    const fill = count ? `rgb(226 219 206 / ${(0.16 + share * 0.5).toFixed(3)})` : "#252321";
    return `<path d="${shape.d}" fill="${fill}" stroke="#121110" stroke-width="0.6"/>`;
  })
  .join("");
const dots = [...stats.places]
  .sort((a, b) => a.visitors - b.visitors)
  .map((place) => {
    const point = projection([place.lon, place.lat]);
    if (!point) return "";
    const radius = 2.2 + 7.5 * Math.sqrt(place.visitors / largest);
    return `<g transform="translate(${point[0].toFixed(1)} ${point[1].toFixed(1)})"><circle r="${(radius * 2.4).toFixed(1)}" fill="#f8f6f1" opacity="0.14"/><circle r="${radius.toFixed(1)}" fill="none" stroke="#f8f6f1" stroke-width="0.8"/><circle r="${Math.max(1.6, radius * 0.42).toFixed(1)}" fill="#f8f6f1"/></g>`;
  })
  .join("");
const map = `<svg viewBox="0 0 ${mapWidth} ${mapHeight}" width="${mapWidth}" height="${mapHeight}" role="img" aria-label="Visitors by city">
  <path d="${path({ type: "Sphere" }) ?? ""}" fill="#171614"/>
  <path d="${path(geoGraticule10()) ?? ""}" fill="none" stroke="#f8f6f1" stroke-opacity="0.07" stroke-width="0.6"/>
  ${landPaths}
  ${dots}
</svg>`;

const generated = new Date(stats.generated_at);
const stamp = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
}).format(generated);

// The decision is the 13:36 IST scorecard (D-023), not the live event log below it.
const results = [
  ["Homepage", "Rail stayed", "Grid 24 of 60 opened a piece, rail 17 of 82. Chance 96.3%. The interval crossed zero."],
  ["Size", "Choose stayed", "6 of 20 added the piece, against 5 of 22. Under 50 a side."],
  ["Pairing", "Block stayed", "1.17 pieces opened against 1.46. Under 50 a side."],
  ["Associate", "Silent stayed", "5 of 14 sent a message, against 0 of 9. Under the floor of 5."],
  ["Phone", "Scrolls back", "1 of 2 added the piece, against 1 of 5. Under 50 a side."],
];
const resultRows = results
  .map(
    ([name, shipped, detail]) =>
      `<div class="result"><b>${name}</b><em>${shipped}</em><span>${detail}</span></div>`,
  )
  .join("");

const maxBar = 620;
const bars = funnel
  .map(([label, count]) => {
    const width = Math.max(8, Math.round((count / visitors) * maxBar));
    return `<div class="row"><div class="meta"><b>${count}</b><span>${label}</span></div><i style="width:${width}px"></i></div>`;
  })
  .join("");

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8"/>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100,400;100,500;100,600&display=swap"/>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 1200px; background: #eeeae3; color: #121110; font-family: Archivo, sans-serif; }
  main { width: 1200px; height: 1200px; padding: 44px 48px 36px; display: flex; flex-direction: column; }
  header { display: flex; justify-content: space-between; align-items: flex-end; }
  h1 { font-weight: 500; font-size: 52px; letter-spacing: 0.14em; line-height: 1; }
  .when { text-align: right; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; color: #6b665d; line-height: 1.45; }
  .lede { margin-top: 12px; font-size: 20px; color: #2e2d2a; }
  .results { margin-top: 16px; display: flex; flex-direction: column; }
  .result { display: grid; grid-template-columns: 132px 148px 1fr; gap: 12px; align-items: baseline; padding: 7px 0; border-top: 1px solid #d3ccbf; }
  .result b { font-weight: 500; font-size: 15px; letter-spacing: 0.04em; }
  .result em { font-style: normal; font-size: 15px; color: #2e2d2a; }
  .result span { font-size: 14px; color: #6b665d; line-height: 1.35; }
  .map { margin-top: 16px; background: #171614; line-height: 0; }
  .map svg { width: 100%; height: 420px; }
  .places { display: flex; gap: 14px; margin-top: 12px; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #6b665d; }
  .funnel { margin-top: 14px; display: flex; flex-direction: column; gap: 7px; }
  .row { display: grid; grid-template-columns: 250px 1fr; align-items: center; gap: 16px; }
  .meta { display: flex; align-items: baseline; gap: 12px; }
  .meta b { font-weight: 500; font-size: 24px; font-variant-numeric: tabular-nums; width: 52px; }
  .meta span { font-size: 15px; color: #2e2d2a; }
  .row i { display: block; height: 6px; background: #121110; }
  footer { margin-top: auto; display: flex; justify-content: space-between; align-items: flex-end; padding-top: 14px; border-top: 1px solid #d3ccbf; }
  .url { font-size: 20px; letter-spacing: 0.01em; }
  .note { font-size: 14px; color: #6b665d; text-align: right; line-height: 1.45; }
</style>
</head>
<body>
<main>
  <header>
    <h1>STILLFORM</h1>
    <div class="when">Ended 29 Nov<br/>13:41 IST</div>
  </header>
  <p class="lede">Five tests closed. Today's page is what shipped.</p>
  <div class="results">${resultRows}</div>
  <div class="map">${map}</div>
  <div class="places">${topCountries.join("<span>·</span>")}</div>
  <div class="funnel">${bars}</div>
  <footer>
    <div class="url">stillform-sepia.vercel.app</div>
    <div class="note">${countries} countries · ${cities} cities · ${devices.desktop ?? 0} on a desk · ${devices.mobile ?? 0} on a phone${devices.tablet ? ` · ${devices.tablet} on a tablet` : ""}<br/>Event log at ${stamp} IST. Checkout charges nothing.</div>
  </footer>
</main>
</body>
</html>`;

const htmlFile = join(tmpdir(), "stillform-share-card.html");
const imagePath = fileURLToPath(new URL("../docs/share/stillform-share-card.jpg", import.meta.url));
writeFileSync(htmlFile, html);

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 1200 }, deviceScaleFactor: 2 });
await page.goto(pathToFileURL(htmlFile).href, { waitUntil: "networkidle" });
await page.screenshot({ path: imagePath, type: "jpeg", quality: 92 });
await browser.close();

console.log(JSON.stringify({ visitors, countries, cities, funnel, devices, topCountries, stamp, generated_at: stats.generated_at }));
