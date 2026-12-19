// Builds public/sitemap.xml from the routes gen-meta.mjs already collected in api/_routes.ts
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const BASE = "https://zubs.me";
const SKIP = new Set(["/mom"]);

const src = readFileSync(join(ROOT, "api/_routes.ts"), "utf8");
const paths = [...src.matchAll(/^ {2}"(\/[^"]*)": \{/gm)]
  .map((m) => m[1])
  .filter((p) => !SKIP.has(p));

const today = new Date().toISOString().slice(0, 10);
const urls = paths
  .map(
    (p) =>
      `  <url>\n    <loc>${BASE}${p === "/" ? "" : p}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`,
  )
  .join("\n");

writeFileSync(
  join(ROOT, "public/sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
console.log(`sitemap.xml: ${paths.length} urls`);
