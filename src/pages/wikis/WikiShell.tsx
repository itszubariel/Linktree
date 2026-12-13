import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import type { Wiki } from "./wikiContent";
import { WIKI_HOME, pageSections, wikiHref } from "./wikiContent";

interface WikiShellProps {
  wiki: Wiki;
  activePage?: string;
  children: ReactNode;
}

export function WikiShell({ wiki, activePage, children }: WikiShellProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const [openSection, setOpenSection] = useState<string | null>(
    activePage ?? null,
  );
  useEffect(() => {
    if (activePage) setOpenSection(activePage);
  }, [activePage]);

  const totalPages = wiki.pages.length + (wiki.main ? 1 : 0);
  const filterable = wiki.pages.length > 0;
  const pages = filterable
    ? wiki.pages.filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q)),
      )
    : [];

  const toggleSection = (slug: string) =>
    setOpenSection((prev) => (prev === slug ? null : slug));
  const openSectionFor = (slug: string) => setOpenSection(slug);
  const hasTree = (slug: string) =>
    pageSections(wiki.meta.slug, slug).length > 0;
  const treeOpen = (slug: string) => q.length > 0 || openSection === slug;
  const shownSections = (slug: string) => {
    const all = pageSections(wiki.meta.slug, slug);
    return q ? all.filter((s) => s.title.toLowerCase().includes(q)) : all;
  };
  const treeLinks = (slug: string) =>
    treeOpen(slug) && shownSections(slug).length > 0
      ? shownSections(slug).map((s) => (
          <li key={s.id}>
            <Link
              to={`${wikiHref(wiki.meta.slug, slug)}#${s.id}`}
              className="wiki-nav-sub"
              style={{
                paddingLeft: `${0.6 + Math.max(0, s.level - 2) * 0.7}rem`,
              }}
              onClick={() => setOpen(false)}
            >
              {s.title}
            </Link>
          </li>
        ))
      : null;

  return (
    <main className="wiki-layout">
      <div className="wiki-body">
        <aside className={`wiki-sidebar${open ? " open" : ""}`}>
          <div className="wiki-sidebar-head">
            <span className="wiki-sidebar-title">contents</span>
            <span className="wiki-sidebar-meta">
              {totalPages} page{totalPages === 1 ? "" : "s"}
            </span>
          </div>

          {filterable && (
            <div className="wiki-sidebar-search">
              <i className="fa-solid fa-magnifying-glass" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="filter pages..."
                aria-label="Filter wiki pages"
              />
              {query && (
                <button
                  className="wiki-sidebar-clear"
                  onClick={() => setQuery("")}
                  aria-label="Clear filter"
                >
                  <i className="fa-solid fa-xmark" />
                </button>
              )}
            </div>
          )}

          <nav className="wiki-nav">
            <NavLink
              to={wikiHref(wiki.meta.slug, "main")}
              end
              className={({ isActive }) =>
                `wiki-nav-link${
                  isActive &&
                  (activePage === undefined || activePage === "main")
                    ? " active"
                    : ""
                }${treeOpen("main") ? " open" : ""}`
              }
              onClick={() => {
                setOpen(false);
                openSectionFor("main");
              }}
            >
              {hasTree("main") && !q && (
                <i
                  className="fa-solid fa-chevron-right wiki-nav-caret"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleSection("main");
                  }}
                />
              )}
              <span className="wn-n">00</span>
              <span className="wn-t">
                {wiki.meta.navTitle ?? wiki.meta.title}
              </span>
            </NavLink>
            {treeLinks("main") && (
              <ul className="wiki-nav-sublist">{treeLinks("main")}</ul>
            )}

            {pages.map((p) => (
              <div className="wiki-nav-item" key={p.slug}>
                <NavLink
                  to={wikiHref(wiki.meta.slug, p.slug)}
                  className={({ isActive }) =>
                    `wiki-nav-link${isActive && p.slug === activePage ? " active" : ""}${
                      treeOpen(p.slug) ? " open" : ""
                    }`
                  }
                  onClick={() => {
                    setOpen(false);
                    openSectionFor(p.slug);
                  }}
                >
                  {hasTree(p.slug) && !q && (
                    <i
                      className="fa-solid fa-chevron-right wiki-nav-caret"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleSection(p.slug);
                      }}
                    />
                  )}
                  <span className="wn-n">
                    {String(wiki.pages.indexOf(p) + 1).padStart(2, "0")}
                  </span>
                  <span className="wn-t">{p.title}</span>
                </NavLink>
                {treeLinks(p.slug) && (
                  <ul className="wiki-nav-sublist">{treeLinks(p.slug)}</ul>
                )}
              </div>
            ))}

            {filterable && pages.length === 0 && (
              <span className="wiki-nav-empty">no pages match</span>
            )}
          </nav>
        </aside>

        {open && <div className="wiki-scrim" onClick={() => setOpen(false)} />}

        <div className="wiki-content">
          <div className="wiki-topbar">
            <button
              className="wiki-toggle"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label="Toggle contents"
            >
              <i className={`fa-solid ${open ? "fa-xmark" : "fa-bars"}`} />
            </button>
            <Link to={WIKI_HOME} className="wiki-crumb">
              wikis
            </Link>
            <span className="wiki-crumb-sep">/</span>
            <span className="wiki-crumb" style={{ color: wiki.meta.accent }}>
              {wiki.meta.title}
            </span>
          </div>

          {children}
        </div>
      </div>
    </main>
  );
}
