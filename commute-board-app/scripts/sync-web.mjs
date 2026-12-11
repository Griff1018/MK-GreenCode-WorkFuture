// Copies ../commute-dashboard.html into www/index.html for the Android app:
// CDN libraries are swapped for the copies in www/vendor (the app works without a CDN),
// and the header leaves room for the phone's status bar.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let html = readFileSync(join(root, "..", "commute-dashboard.html"), "utf8");

const swaps = [
  ["https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css", "vendor/leaflet.min.css"],
  ["https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js", "vendor/leaflet.min.js"],
  ["https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js", "vendor/jszip.min.js"],
  ["https://cdnjs.cloudflare.com/ajax/libs/maplibre-gl/4.7.1/maplibre-gl.css", "vendor/maplibre-gl.css"],
  ["https://cdnjs.cloudflare.com/ajax/libs/maplibre-gl/4.7.1/maplibre-gl.js", "vendor/maplibre-gl.js"],
  ["https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.1.3/leaflet-maplibre-gl.js", "vendor/leaflet-maplibre-gl.js"],
];
for (const [from, to] of swaps) {
  if (!html.includes(from)) throw new Error(`Expected ${from} in the dashboard`);
  html = html.replace(from, to);
}

const appCss = `
/* ===== Android app: keep clear of the status and navigation bars ===== */
header.top { padding-top: max(env(safe-area-inset-top, 0px), var(--safe-area-inset-top, 0px)); }
footer { padding-bottom: calc(32px + max(env(safe-area-inset-bottom, 0px), var(--safe-area-inset-bottom, 0px))); }
html { -webkit-tap-highlight-color: transparent; }
</style>`;
html = html.replace("</style>", appCss);

writeFileSync(join(root, "www", "index.html"), html);
console.log("www/index.html updated");
