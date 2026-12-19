import { NOT_FOUND, ROUTES, type RouteMeta } from "./_routes";

const DEFAULT_IMAGE = "https://zubs.me/images/1pfp.jpg";
const BASE_URL = "https://zubs.me";
const WIKI_URL = "https://wiki.zubs.me";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalize(path: string): string {
  const p = ("/" + path).replace(/\/{2,}/g, "/").replace(/\/+$/, "");
  return (p || "/").toLowerCase();
}

function resolve(path: string, isWikiHost: boolean): RouteMeta | null {
  const key = isWikiHost ? normalize(`/wiki${path}`) : normalize(path);
  return ROUTES[key] ?? null;
}

function metaHtml(url: string, meta: RouteMeta): string {
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const href = escapeHtml(url);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <meta name="author" content="Zubariel" />
  <link rel="canonical" href="${href}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Zubariel" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:image" content="${DEFAULT_IMAGE}" />
  <meta property="og:url" content="${href}" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image" content="${DEFAULT_IMAGE}" />
  <meta name="theme-color" content="#fffffe" />
</head>
<body></body>
</html>`;
}

export const config = { runtime: "edge" };

export default async function handler(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const isWikiHost = url.hostname.startsWith("wiki.");
  const isMomHost = url.hostname.replace(/^www\./, "") === "zubariel.mom";
  const path = isMomHost ? "/mom" : url.searchParams.get("path") || "/";

  const meta = resolve(path, isWikiHost);
  if (isMomHost && meta) {
    return new Response(metaHtml("https://zubariel.mom", meta), {
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
  const base = isWikiHost ? WIKI_URL : BASE_URL;
  const canonical = `${base}${normalize(path) === "/" ? "" : normalize(path)}`;

  return new Response(metaHtml(canonical || base, meta ?? NOT_FOUND), {
    status: meta ? 200 : 404,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
