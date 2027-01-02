import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { Seo } from "../../components/layout/Seo";
import { scrollToElement } from "../../lib/scroll";
import { WikiMarkdown } from "./WikiMarkdown";
import { WikiShell } from "./WikiShell";
import {
  WIKI_HOME,
  getPage,
  getWiki,
  getWikis,
  pageSections,
  wikiHref,
} from "./wikiContent";
import { NotFoundPage } from "../NotFoundPage";

function OnThisPage({ wiki, page }: { wiki: string; page: string }) {
  const sections = pageSections(wiki, page).filter((s) => s.level <= 2);
  const [active, setActive] = useState<string | null>(sections[0]?.id ?? null);

  useEffect(() => {
    let raf = 0;
    const pick = () => {
      raf = 0;
      const line = window.innerHeight * 0.3;
      let current = sections[0]?.id ?? null;
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= line) current = sec.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(pick);
    };
    pick();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [wiki, page]);

  if (sections.length < 2) return null;
  return (
    <aside className="wa-toc">
      <span className="mono wa-toc-kick">on this page</span>
      <ol>
        {sections.map((s, i) => (
          <li key={s.id} className={active === s.id ? "on" : ""}>
            <Link
              to={`#${s.id}`}
              onClick={() => scrollToElement(document.getElementById(s.id))}
            >
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              {s.title}
            </Link>
          </li>
        ))}
      </ol>
    </aside>
  );
}

export function WikiPage() {
  const { wiki: wikiSlug, page: pageSlug } = useParams<{
    wiki: string;
    page: string;
  }>();
  const location = useLocation();
  const wiki = getWiki(wikiSlug);
  const page = getPage(wikiSlug, pageSlug);

  useEffect(() => {
    if (!location.hash || !page) return;
    scrollToElement(document.getElementById(location.hash.slice(1)));
  }, [location.hash, page]);

  if (!wiki || !page) {
    return <NotFoundPage />;
  }

  const isMain = page.slug === "main";
  const words = page.body.split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 220));
  const title = isMain ? wiki.meta.title : page.title;

  const navOrder = wiki.main ? [wiki.main, ...wiki.pages] : wiki.pages;
  const navIdx = navOrder.findIndex((p) => p.slug === page.slug);
  const internal = navOrder.length > 1;

  let prevLink: { to: string; title: string } | null = null;
  let nextLink: { to: string; title: string } | null = null;

  if (internal) {
    prevLink = {
      to: wikiHref(
        wiki.meta.slug,
        navOrder[(navIdx - 1 + navOrder.length) % navOrder.length].slug,
      ),
      title: navOrder[(navIdx - 1 + navOrder.length) % navOrder.length].title,
    };
    nextLink = {
      to: wikiHref(
        wiki.meta.slug,
        navOrder[(navIdx + 1) % navOrder.length].slug,
      ),
      title: navOrder[(navIdx + 1) % navOrder.length].title,
    };
  } else {
    prevLink = { to: WIKI_HOME, title: "wikis" };
    const metas = getWikis().filter((m) => m.category === wiki.meta.category);
    const i = metas.findIndex((m) => m.slug === wiki.meta.slug);
    const nextMeta = metas.length > 1 ? metas[(i + 1) % metas.length] : null;
    nextLink = nextMeta
      ? { to: wikiHref(nextMeta.slug, "main"), title: nextMeta.title }
      : null;
  }

  return (
    <WikiShell wiki={wiki} activePage={page.slug}>
      <Seo
        title={isMain ? title : `${title} | ${wiki.meta.title}`}
        ogTitle={title}
        description={
          isMain
            ? wiki.meta.description
            : `${page.title}. A page in the ${wiki.meta.title} wiki.`
        }
        keywords={isMain ? wiki.meta.title : page.tags.join(", ")}
      />

      <div className="wa">
        <article className="wiki-article" key={page.slug}>
          <header className="wiki-article-head wa-head">
            <div className="wa-meta mono">
              <span className="wa-wiki">
                <i className={isMain ? wiki.meta.icon : "fa-solid fa-book"} />{" "}
                {isMain ? wiki.meta.tagline : wiki.meta.title}
              </span>
              {internal && (
                <span>
                  page {String(navIdx + 1).padStart(2, "0")} /{" "}
                  {String(navOrder.length).padStart(2, "0")}
                </span>
              )}
              <span>~{minutes} min read</span>
            </div>
            <h1 className="wa-title">
              <span>{title}</span>
            </h1>
            {!isMain && page.tags.length > 0 && (
              <div className="wa-tags">
                {page.tags.map((t) => (
                  <span key={t} className="wiki-article-tag">
                    #{t}
                  </span>
                ))}
              </div>
            )}
          </header>

          <WikiMarkdown wiki={wiki.meta.slug} body={page.body} />

          {(prevLink || nextLink) && (
            <footer className="wiki-article-foot">
              <nav className="wiki-page-nav" aria-label="Page navigation">
                {prevLink && (
                  <Link to={prevLink.to} className="wiki-page-link prev">
                    <span className="wiki-page-kicker">
                      <i className="fa-solid fa-arrow-left" /> previous
                    </span>
                    <span className="wiki-page-title">{prevLink.title}</span>
                  </Link>
                )}
                {nextLink && (
                  <Link to={nextLink.to} className="wiki-page-link next">
                    <span className="wiki-page-kicker">
                      next <i className="fa-solid fa-arrow-right" />
                    </span>
                    <span className="wiki-page-title">{nextLink.title}</span>
                  </Link>
                )}
              </nav>
            </footer>
          )}
        </article>
        <OnThisPage wiki={wiki.meta.slug} page={page.slug} />
      </div>
    </WikiShell>
  );
}
