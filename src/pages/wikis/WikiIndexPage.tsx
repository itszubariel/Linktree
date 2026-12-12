import { Link } from "react-router-dom";
import { Seo } from "../../components/Seo";
import { BigHero } from "../../components/BigHero";
import { getWiki, getWikis, wikiHref } from "./wikiContent";

const CATEGORIES: { key: string; label: string }[] = [
  { key: "interests", label: "Interests" },
  { key: "journal", label: "Journal" },
];

function pageCount(slug: string): number {
  const wiki = getWiki(slug);
  if (!wiki) return 0;
  return wiki.pages.length + (wiki.main ? 1 : 0);
}

export function WikiIndexPage() {
  const wikis = getWikis();

  const groups = CATEGORIES.map((cat) => ({
    ...cat,
    items: wikis.filter((w) => w.category === cat.key),
  })).filter((g) => g.items.length > 0);

  return (
    <main>
      <Seo
        title="Zubariel | Wikis"
        ogTitle="Wikis"
        description="Wikis I write about Greek mythology, Japanese folklore, and a few personal things."
        keywords="Zubariel, wiki, Greek mythology, Japanese folklore, yokai, writing"
      />

      <BigHero
        kicker="// the archive"
        ghost="WIKI"
        lines={["My", <span className="pfx-dim">Wikis</span>]}
        stats={[
          { value: wikis.length, label: "wikis" },
          {
            value: wikis.reduce((n, w) => n + pageCount(w.slug), 0),
            label: "pages",
          },
        ]}
        sub="A collection of random wikis I write, mostly for myself. No theme, no schedule. Just pages that pile up."
      />

      {wikis.length === 0 ? (
        <section className="section" style={{ paddingTop: "2rem" }}>
          <p className="page-hero-sub" style={{ textAlign: "center" }}>
            No wikis yet. Drop a folder into{" "}
            <code className="wiki-inline-code">src/pages/wikis/content/</code>{" "}
            and one shows up here.
          </p>
        </section>
      ) : (
        groups.map((g) => (
          <section
            className="section"
            key={g.key}
            style={{ paddingTop: "2rem" }}
          >
            <div className="section-head">
              <div>
                <p className="kicker">// {g.key}</p>
                <h2>{g.label}</h2>
              </div>
              <span className="count">
                {String(g.items.length).padStart(2, "0")} wikis
              </span>
            </div>

            <div className="wk-list">
              {g.items.map((w, i) => (
                <Link
                  key={w.slug}
                  to={wikiHref(w.slug, "main")}
                  className="wk-row rise"
                  style={{ animationDelay: `${0.06 * i}s` }}
                >
                  <span className="wk-icon">
                    <i className={w.icon} />
                  </span>
                  <span className="wk-main">
                    <span className="wk-title">{w.title}</span>
                    <span className="wk-tag mono" data-scramble>
                      {w.tagline}
                    </span>
                    <span className="wk-desc">{w.description}</span>
                  </span>
                  <span className="wk-pages">
                    <b>{pageCount(w.slug)}</b>
                    <span className="mono">
                      page{pageCount(w.slug) === 1 ? "" : "s"}
                    </span>
                  </span>
                  <i className="fa-solid fa-arrow-right wk-arrow" />
                </Link>
              ))}
            </div>
          </section>
        ))
      )}
    </main>
  );
}
