import { Link } from "react-router-dom";
import { SNIPPET_CATEGORIES, type Snippet } from "../data/snippets";
import { Seo } from "../components/Seo";
import { BigHero } from "../components/BigHero";

function SnippetCard({ snippet, i }: { snippet: Snippet; i: number }) {
  return (
    <Link
      to={`/snippet/${snippet.link}`}
      className="sn-card rise"
      style={{ animationDelay: `${(i % 6) * 0.05}s` }}
      data-tilt
    >
      <div className="sn-bar">
        <span className="sn-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="sn-file mono" data-scramble>
          ~/{snippet.link}
        </span>
      </div>
      <div className="sn-body">
        <h3 className="sn-title">{snippet.title}</h3>
        <p className="sn-desc">{snippet.desc}</p>
      </div>
      <div className="sn-foot">
        <span className="sn-tags">
          {snippet.tags.map((t) => (
            <span key={t} className="snippet-tag">
              {t}
            </span>
          ))}
        </span>
        <span className="sn-open mono">
          open <i className="fa-solid fa-arrow-right" />
        </span>
      </div>
    </Link>
  );
}

export function SnippetsPage() {
  const total = SNIPPET_CATEGORIES.reduce(
    (sum, c) => sum + c.snippets.length,
    0,
  );

  return (
    <main>
      <Seo
        title="Zubariel | Snippets"
        ogTitle="Snippets"
        description="Code snippets I've written for web development, Minecraft Fabric modding, and BDFD Discord bots. Copy, paste, and tweak."
        keywords="Zubariel, code snippets, JavaScript, Fabric, Minecraft modding, BDFD, Discord bots"
      />

      <BigHero
        kicker="// tinkering & building"
        ghost="</>"
        lines={["Code", <span className="pfx-dim">Snippets</span>]}
        stats={[
          { value: total, label: "snippets" },
          { value: SNIPPET_CATEGORIES.length, label: "categories" },
        ]}
        sub="Small, copy-paste-ready examples for web development, Minecraft Fabric modding, and BDFD Discord bots."
      />

      {SNIPPET_CATEGORIES.map((c, ci) => (
        <section key={c.id} className="section">
          <div className="section-head">
            <div>
              <p className="kicker">
                <span className="pfx-n">{String(ci + 1).padStart(2, "0")}</span>{" "}
                {c.kicker}
              </p>
              <h2>{c.label}</h2>
            </div>
            <span className="count">
              {String(c.snippets.length).padStart(2, "0")} snippet
              {c.snippets.length !== 1 ? "s" : ""}
            </span>
          </div>
          <div className="sn-grid">
            {c.snippets.map((s, i) => (
              <SnippetCard key={s.title} snippet={s} i={i} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
