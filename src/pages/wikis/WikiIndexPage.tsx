import { Link } from "react-router-dom";
import { Seo } from "../../components/Seo";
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

      <section className="page-hero">
        <p className="kicker">// the archive</p>
        <h1>
          My <span className="gradient-word">Wikis</span>
        </h1>
        <p className="page-hero-sub">
          A collection of random wikis I write, mostly for myself. No theme, no
          schedule. Just pages that pile up.
        </p>
      </section>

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

            <div className="grid-wikis">
              {g.items.map((w, i) => (
                <Link
                  key={w.slug}
                  to={wikiHref(w.slug, "main")}
                  className="wiki-card rise"
                  style={{ animationDelay: `${0.05 * i}s` }}
                >
                  <span className="wiki-card-icon">
                    <i className={w.icon} />
                  </span>
                  <span className="wiki-card-body">
                    <span className="wiki-card-title">{w.title}</span>
                    <span className="wiki-card-tagline">
                      {w.tagline} · {pageCount(w.slug)} page
                      {pageCount(w.slug) === 1 ? "" : "s"}
                    </span>
                    <span className="wiki-card-desc clamp">
                      {w.description}
                    </span>
                  </span>
                  <span className="wiki-card-actions">
                    <span className="btn btn-ghost project-view">
                      View Wiki <i className="fa-solid fa-arrow-right" />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))
      )}
    </main>
  );
}
