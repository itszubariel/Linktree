import { getWiki, getWikis } from "../../pages/wikis/wikiContent";
import { projectGroups } from "../../data/projects";
import { SNIPPET_CATEGORIES } from "../../data/snippets";

export const MORE = [
  { label: "Anime list", to: "/anime-list" },
  { label: "Manga list", to: "/manga-list" },
];

export const ELSEWHERE = [
  { label: "GitHub", href: "https://github.zubs.me" },
  { label: "Discord", href: "https://discord.zubs.me" },
  { label: "LinkedIn", href: "https://linkedin.zubs.me" },
  { label: "Instagram", href: "https://insta.zubs.me" },
  { label: "YouTube", href: "https://youtube.zubs.me" },
  { label: "Sponsor", href: "https://sponsor.zubs.me" },
];

export const NAME = "ZUBARIEL";

export const NUMBERS = [
  { n: "5+", label: "years writing code" },
  {
    n: String(
      new Set(projectGroups.flatMap((g) => g.items.map((p) => p.name))).size,
    ),
    label: "projects",
  },
  {
    n: String(SNIPPET_CATEGORIES.reduce((s, c) => s + c.snippets.length, 0)),
    label: "code snippets",
  },
  {
    n: String(
      getWikis().reduce((s, w) => s + (getWiki(w.slug)?.pages.length ?? 0), 0),
    ),
    label: "wiki pages",
  },
];

export const UPDATED = new Date(__BUILD_DATE__).toLocaleDateString("en-AU", {
  day: "numeric",
  month: "short",
  year: "numeric",
});
