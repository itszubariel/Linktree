interface Frontmatter {
  title?: string;
  tags?: string[];
  order?: number;
}

function parseFrontmatter(raw: string): { data: Frontmatter; content: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!m) return { data: {}, content: raw };

  const data: Frontmatter = {};
  for (const line of m[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const value = line.slice(idx + 1).trim();
    if (key === "title") {
      data.title = value.replace(/^["']|["']$/g, "") || undefined;
    } else if (key === "order") {
      const n = Number(value);
      data.order = Number.isNaN(n) ? undefined : n;
    } else if (key === "tags" && value.startsWith("[")) {
      data.tags = value
        .replace(/^\[|\]$/g, "")
        .split(",")
        .map((s) => s.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    }
  }

  return { data, content: raw.slice(m[0].length) };
}

export interface WikiMeta {
  slug: string;
  title: string;
  navTitle?: string;
  tagline: string;
  description: string;
  icon: string;
  accent: string;
  category: string;
  order: number;
}

export interface WikiPage {
  wiki: string;
  slug: string;
  title: string;
  tags: string[];
  order: number;
  body: string;
}

export interface Wiki {
  meta: WikiMeta;
  main: WikiPage | null;
  pages: WikiPage[];
}

const jsonModules = import.meta.glob("./content/*/index.json", {
  eager: true,
}) as Record<string, { default: Omit<WikiMeta, "slug"> }>;

const mdModules = import.meta.glob("./content/*/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function slugify(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const wikis: Wiki[] = Object.entries(jsonModules)
  .map(([path, mod]) => {
    const slug = path.split("/")[2] ?? "";
    return { ...mod.default, slug };
  })
  .sort((a, b) => a.order - b.order)
  .map((meta) => {
    const rawPages = Object.entries(mdModules)
      .filter(([p]) => p.split("/")[2] === meta.slug)
      .map(([p, raw]) => {
        const file = parseFrontmatter(raw);
        const slug = p.split("/").pop()?.replace(/\.md$/, "") ?? "";
        const data = file.data;
        return {
          wiki: meta.slug,
          slug,
          title: data.title ?? slug,
          tags: data.tags ?? [],
          order: data.order ?? 99,
          body: file.content.trim(),
        };
      })
      .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

    const main = rawPages.find((p) => p.slug === "main") ?? null;

    return {
      meta,
      main,
      pages: rawPages.filter((p) => p.slug !== "main"),
    };
  });

const bySlug = new Map(wikis.map((w) => [w.meta.slug, w]));
const pageIndex = new Map<string, Map<string, WikiPage>>();
for (const wiki of wikis) {
  pageIndex.set(
    wiki.meta.slug,
    new Map(
      [wiki.main, ...wiki.pages].filter(Boolean).map((p) => [p!.slug, p!]),
    ),
  );
}

export interface WikiSection {
  id: string;
  level: number;
  title: string;
}

function extractSections(body: string): WikiSection[] {
  const sections: WikiSection[] = [];
  let inFence = false;
  for (const line of body.split("\n")) {
    const t = line.trim();
    if (t.startsWith("```")) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const m = /^(#{1,6})\s+(.+)$/.exec(t);
    if (m) {
      const title = m[2].trim().replace(/[*`]/g, "");
      sections.push({ id: slugify(title), level: m[1].length, title });
    }
  }
  return sections;
}

const sectionIndex = new Map<string, Map<string, WikiSection[]>>();
for (const wiki of wikis) {
  const byPage = new Map<string, WikiSection[]>();
  for (const p of [wiki.main, ...wiki.pages]) {
    if (p) byPage.set(p.slug, extractSections(p.body));
  }
  sectionIndex.set(wiki.meta.slug, byPage);
}

export function pageSections(
  wikiSlug: string,
  pageSlug: string,
): WikiSection[] {
  return sectionIndex.get(wikiSlug)?.get(pageSlug) ?? [];
}

export const IS_WIKI_HOST: boolean =
  typeof window !== "undefined" && window.location.hostname.startsWith("wiki.");

export const WIKI_BASE: string = IS_WIKI_HOST ? "" : "/wiki";

export const WIKI_HOME: string = WIKI_BASE || "/";

export function wikiHref(wiki: string, page?: string): string {
  return `${WIKI_BASE}/${wiki}${page ? `/${page}` : ""}`;
}

export function getWikis(): WikiMeta[] {
  return wikis.map((w) => w.meta);
}

export function getWiki(slug?: string): Wiki | null {
  return (slug && bySlug.get(slug)) || null;
}

export function getPage(wikiSlug?: string, pageSlug?: string): WikiPage | null {
  if (!wikiSlug || !pageSlug) return null;
  return pageIndex.get(wikiSlug)?.get(pageSlug) ?? null;
}

export function pageSlugs(wikiSlug: string): Set<string> {
  return new Set(pageIndex.get(wikiSlug)?.keys() ?? []);
}

export function expandWikilinks(md: string): string {
  return md.replace(
    /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,
    (_whole, target: string, label?: string) =>
      `[${
        label?.trim() || target.trim()
      }](WIKILINK-${encodeURIComponent(target.trim())})`,
  );
}

export { slugify };
