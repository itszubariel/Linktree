// Generates api/_routes.ts: the title and description that link-preview bots
// (Discord, Twitter, WhatsApp, ...) see for every page on the site.
// Runs before every build, so previews always match the pages themselves.
import { readFileSync, readdirSync, existsSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "src");
const read = (p) => readFileSync(p, "utf8");

const routes = {};
const add = (path, title, description) => {
  routes[path] = { title, description: clip(description) };
};

function clip(text, max = 200) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "") + "…";
}

// --- Main routes: map each path in App.tsx to its component's file ---------
const app = read(join(SRC, "App.tsx"));
const mainBlock = app.slice(app.indexOf("function MainRoutes"));

const importPaths = {};
for (const m of app.matchAll(/import\s*\{([^}]+)\}\s*from\s*"([^"]+)"/g)) {
  for (const name of m[1]
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)) {
    importPaths[name] = m[2];
  }
}

const snippetIndex = read(join(SRC, "pages/snippets/index.ts"));
const snippetFiles = {};
for (const m of snippetIndex.matchAll(
  /export\s*\{\s*(\w+)\s*\}\s*from\s*"\.\/([^"]+)"/g,
)) {
  snippetFiles[m[1]] = join(SRC, "pages/snippets", `${m[2]}.tsx`);
}

function findModule(base) {
  for (const ext of [".tsx", ".ts", "/index.tsx", "/index.ts"]) {
    if (existsSync(base + ext)) return base + ext;
  }
  return null;
}

function resolveFile(component) {
  if (snippetFiles[component]) return snippetFiles[component];
  const from = importPaths[component];
  if (!from) return null;
  let file = findModule(join(SRC, from));
  // Follow re-exports such as `export { WikiIndexPage } from "./WikiIndexPage"`.
  for (let hops = 0; file && hops < 3; hops++) {
    const re = new RegExp(
      `export\\s*\\{[^}]*\\b${component}\\b[^}]*\\}\\s*from\\s*"([^"]+)"`,
    );
    const m = re.exec(read(file));
    if (!m) break;
    file = findModule(join(dirname(file), m[1]));
  }
  return file;
}

const tpl = (src, key) => {
  const m = new RegExp(`${key}:\\s*\`((?:\\\\.|[^\`\\\\])*)\``).exec(src);
  return m ? m[1].replace(/\\`/g, "`").replace(/`/g, "") : null;
};
const attr = (src, key) => {
  const m = new RegExp(`<Seo[\\s\\S]*?\\b${key}="([^"]*)"`).exec(src);
  return m ? m[1] : null;
};

for (const m of mainBlock.matchAll(
  /path="([^"]+)"\s*element=\{<(\w+)[^>]*\/>\}/g,
)) {
  const [, path, component] = m;
  if (path.includes(":") || path === "*" || component === "Navigate") continue;
  const file = resolveFile(component);
  if (!file) continue;
  const src = read(file);

  if (snippetFiles[component]) {
    const title = [
      tpl(src, "head"),
      `${tpl(src, "word") ?? ""}${tpl(src, "tail") ?? ""}`,
    ]
      .filter(Boolean)
      .join(" ")
      .replace(/\.$/, "");
    add(path, title, tpl(src, "subtitle") ?? "");
    continue;
  }

  const title = attr(src, "ogTitle") ?? attr(src, "title");
  const description = attr(src, "description");
  if (title && description) add(path, title, description);
}

// --- Wikis: one entry per wiki and per page --------------------------------
function frontmatter(raw) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  const data = {};
  if (m) {
    for (const line of m[1].split(/\r?\n/)) {
      const i = line.indexOf(":");
      if (i > -1)
        data[line.slice(0, i).trim()] = line
          .slice(i + 1)
          .trim()
          .replace(/^["']|["']$/g, "");
    }
  }
  return { data, body: m ? raw.slice(m[0].length) : raw };
}

function firstParagraph(md) {
  for (const block of md.split(/\n\s*\n/)) {
    const b = block.trim();
    if (!b || /^(#|---|\*\s|-\s|<|>|\||!\[|```)/.test(b)) continue;
    return b
      .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
      .replace(/\[\[([^\]]+)\]\]/g, "$1")
      .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/[*_`]/g, "");
  }
  return "";
}

const wikiDir = join(SRC, "pages/wikis/content");
let wikiNames = [];
for (const slug of readdirSync(wikiDir)) {
  const metaPath = join(wikiDir, slug, "index.json");
  if (!existsSync(metaPath)) continue;
  const meta = JSON.parse(read(metaPath));
  wikiNames.push(meta.title);

  add(`/wiki/${slug}`, meta.title, meta.description);
  add(`/wiki/${slug}/main`, meta.title, meta.description);

  for (const file of readdirSync(join(wikiDir, slug))) {
    if (!file.endsWith(".md") || file === "main.md") continue;
    const page = file.replace(/\.md$/, "");
    const { data, body } = frontmatter(read(join(wikiDir, slug, file)));
    const title = data.title || page;
    add(
      `/wiki/${slug}/${page}`,
      `${title} | ${meta.title}`,
      firstParagraph(body) || `${title}. A page in the ${meta.title} wiki.`,
    );
  }
}

if (routes["/wiki/now/main"]) routes["/now"] = routes["/wiki/now/main"];

const NOT_FOUND = {
  title: "Page not found",
  description: "That page doesn't exist. Either it moved, or it never did.",
};

const out = `// Generated by scripts/gen-meta.mjs. Do not edit by hand: run \`npm run build\`
// (or \`node scripts/gen-meta.mjs\`) after changing a page, snippet or wiki.
export interface RouteMeta {
  title: string;
  description: string;
}

export const NOT_FOUND: RouteMeta = ${JSON.stringify(NOT_FOUND, null, 2)};

export const ROUTES: Record<string, RouteMeta> = ${JSON.stringify(
  Object.fromEntries(
    Object.entries(routes).sort(([a], [b]) => a.localeCompare(b)),
  ),
  null,
  2,
)};
`;

writeFileSync(join(ROOT, "api/_routes.ts"), out);
console.log(
  `gen-meta: ${Object.keys(routes).length} routes (${wikiNames.length} wikis)`,
);
