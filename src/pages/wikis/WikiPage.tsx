import { useEffect } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { Seo } from "../../components/Seo";
import { WikiMarkdown } from "./WikiMarkdown";
import { WikiShell } from "./WikiShell";
import { WIKI_HOME, getPage, getWiki, getWikis, wikiHref } from "./wikiContent";
import { NotFoundPage } from "../NotFoundPage";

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
    const el = document.getElementById(location.hash.slice(1));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [location.hash, page]);

  if (!wiki || !page) {
    return <NotFoundPage />;
  }

  const isMain = page.slug === "main";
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

      <article className="wiki-article">
        <header className="wiki-article-head">
          <div className="wiki-article-tags">
            {isMain ? (
              <span
                className="wiki-article-wiki"
                style={{ color: wiki.meta.accent }}
              >
                <i className={wiki.meta.icon} /> {wiki.meta.tagline}
              </span>
            ) : (
              <span
                className="wiki-article-wiki"
                style={{ color: wiki.meta.accent }}
              >
                <i className="fa-solid fa-book" /> {wiki.meta.title}
              </span>
            )}
            {!isMain &&
              page.tags.map((t) => (
                <span key={t} className="wiki-article-tag">
                  #{t}
                </span>
              ))}
          </div>
          <h1>{title}</h1>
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
    </WikiShell>
  );
}
