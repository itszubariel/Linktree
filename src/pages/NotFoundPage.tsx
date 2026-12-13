import { Link, useLocation } from "react-router-dom";
import type { CSSProperties, ReactNode } from "react";
import { Seo } from "../components/layout/Seo";
import { BigHero } from "../components/shared/BigHero";
import { useNotFoundPage } from "../themes";
import { SNIPPET_CATEGORIES } from "../data/snippets";
import {
  IS_WIKI_HOST,
  WIKI_HOME,
  getWiki,
  getWikis,
  wikiHref,
} from "./wikis/wikiContent";

const MAIN_ROUTES = [
  "/",
  "/portfolio",
  "/projects",
  "/snippet",
  "/contact",
  "/anime-list",
  "/manga-list",
  ...SNIPPET_CATEGORIES.flatMap((c) =>
    c.snippets.map((s) => `/snippet/${s.link}`),
  ),
];

const WIKI_ROUTES = getWikis().flatMap((m) => {
  const wiki = getWiki(m.slug);
  if (!wiki) return [];
  return [wiki.main, ...wiki.pages]
    .filter((p) => p !== null)
    .map((p) => wikiHref(m.slug, p.slug));
});

const QUICK_LINKS = [
  {
    to: "/",
    icon: "fa-solid fa-house",
    label: "Home",
    desc: "back to the start",
  },
  {
    to: "/portfolio",
    icon: "fa-solid fa-briefcase",
    label: "Portfolio",
    desc: "experience, skills & work",
  },
  {
    to: "/projects",
    icon: "fa-solid fa-code",
    label: "Projects",
    desc: "everything i've built",
  },
  {
    to: WIKI_HOME,
    icon: "fa-solid fa-scroll",
    label: "Wikis",
    desc: "mythology, folklore & notes",
    wiki: true,
  },
  {
    to: "/snippet",
    icon: "fa-solid fa-scissors",
    label: "Snippets",
    desc: "useful code scraps",
  },
  {
    to: "/contact",
    icon: "fa-solid fa-envelope",
    label: "Contact",
    desc: "get in touch",
  },
];

function distance(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(
        row[j] + 1,
        row[j - 1] + 1,
        prev + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      prev = tmp;
    }
  }
  return row[b.length];
}

function normalize(path: string): string {
  const p = path.toLowerCase().replace(/\/+$/, "");
  return p || "/";
}

function closestRoute(path: string): string | null {
  const target = normalize(path);
  const last = target.split("/").pop() ?? "";
  const candidates = IS_WIKI_HOST
    ? WIKI_ROUTES
    : [...MAIN_ROUTES, ...WIKI_ROUTES];

  let best: string | null = null;
  let bestScore = Infinity;
  for (const route of candidates) {
    if (route === "/" || normalize(route) === target) continue;
    const routeLast = route.split("/").pop() ?? "";
    const score =
      last.length > 2 && routeLast === last
        ? 0
        : last.length > 3 && routeLast.startsWith(last)
          ? 1
          : distance(target, route);
    if (score < bestScore) {
      bestScore = score;
      best = route;
    }
  }

  const limit = Math.max(2, Math.floor(target.length / 3));
  return best && bestScore <= limit ? best : null;
}

function SiteLink({
  to,
  wiki,
  className,
  style,
  children,
}: {
  to: string;
  wiki?: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  if (IS_WIKI_HOST && !wiki && !WIKI_ROUTES.includes(to)) {
    return (
      <a href={`https://zubs.me${to}`} className={className} style={style}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={className} style={style}>
      {children}
    </Link>
  );
}

export function NotFoundPage() {
  const { pathname } = useLocation();
  const suggestion = closestRoute(pathname);
  useNotFoundPage();

  return (
    <main>
      <Seo
        title="Zubariel | 404"
        ogTitle="Page not found"
        description="That page doesn't exist. Head back to my linktree."
        keywords="404, Zubariel, not found, error"
      />
      <BigHero
        kicker="// error 404 · page not found"
        lines={["404.", <span className="pfx-dim">Lost?</span>]}
        stats={[{ value: QUICK_LINKS.length, label: "ways out" }]}
        sub={
          <>
            <code className="nf-path mono">{pathname}</code> doesn't exist.
            Either it moved, or it never did.
          </>
        }
      >
        <div className="nf-actions">
          {suggestion && (
            <span className="nf-suggest mono">
              did you mean <SiteLink to={suggestion}>{suggestion}</SiteLink>?
            </span>
          )}
          <SiteLink to="/" className="btn btn-primary">
            <i className="fa-solid fa-arrow-left" /> Go home
          </SiteLink>
        </div>
      </BigHero>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="kicker">// alternatives</p>
            <h2>Try one of these</h2>
          </div>
          <span className="count">
            {String(QUICK_LINKS.length).padStart(2, "0")} places
          </span>
        </div>

        <div className="idx">
          {QUICK_LINKS.map((l, i) => (
            <SiteLink
              key={l.label}
              to={l.to}
              wiki={l.wiki}
              className="idx-row rise"
              style={{ animationDelay: `${0.06 * i}s` }}
            >
              <span className="idx-num mono">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="idx-title">
                <span className="idx-title-a">{l.label}</span>
                <span className="idx-title-b" aria-hidden="true">
                  {l.label}
                </span>
              </span>
              <span className="idx-desc mono" data-scramble>
                {l.desc}
              </span>
              <i className={`${l.icon} idx-icon`} />
              <i className="fa-solid fa-arrow-right idx-arrow" />
            </SiteLink>
          ))}
        </div>
      </section>
    </main>
  );
}
