import { useEffect, useState } from "react";
import { projectGroups, type Project } from "../data/projects";
import { Seo } from "../components/layout/Seo";
import { BigHero } from "../components/shared/BigHero";

const external = (href: string) => href.startsWith("http");

function linkProps(href: string) {
  return external(href) ? { target: "_blank", rel: "noreferrer" } : {};
}

function Bento({ items }: { items: Project[] }) {
  return (
    <div className="pj-bento">
      {items.map((p, i) => (
        <a
          key={p.name}
          href={p.href}
          {...linkProps(p.href)}
          className="pj-tile rise"
          style={{ animationDelay: `${i * 0.06}s` }}
          data-cursor="big"
          data-tilt
        >
          <img src={p.image} alt={p.name} loading="lazy" />
          <span className="pj-tile-shade" />
          <span className="pj-tile-n mono">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="pj-tile-info">
            <span className="pj-tile-cat mono">{p.category}</span>
            <span className="pj-tile-name">{p.name}</span>
            <span className="pj-tile-desc">{p.desc}</span>
          </span>
          <i className="fa-solid fa-arrow-up-right pj-tile-arrow" />
        </a>
      ))}
    </div>
  );
}

function Rows({ items }: { items: Project[] }) {
  return (
    <div className="pj-rows">
      {items.map((p, i) => (
        <article
          key={p.name}
          className="pj-row rise"
          style={{ animationDelay: `${(i % 8) * 0.04}s` }}
          data-preview={p.image}
        >
          <span className="pj-n mono">{String(i + 1).padStart(2, "0")}</span>
          <img className="pj-thumb" src={p.image} alt="" loading="lazy" />
          <div className="pj-main">
            <h3 className="pj-name">
              <a href={p.href} {...linkProps(p.href)} className="pj-link">
                {p.name}
              </a>
            </h3>
            <p className="pj-cat mono">
              {p.category}
              {p.old && (
                <span
                  className="pj-old"
                  title="old project, not being worked on anymore"
                >
                  <i className="fa-solid fa-box-archive" /> old
                </span>
              )}
            </p>
          </div>
          <p className="pj-desc">{p.desc}</p>
          <div className="pj-tech">
            {p.tech.map((t) => (
              <i key={t.label} className={t.icon} title={t.label} />
            ))}
          </div>
          <div className="pj-actions">
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="pj-gh"
                aria-label={`${p.name} on GitHub`}
              >
                <i className="fa-brands fa-github" />
              </a>
            )}
            <i className="fa-solid fa-arrow-right pj-arrow" />
          </div>
        </article>
      ))}
    </div>
  );
}

export function ProjectsPage() {
  const total = new Set(
    projectGroups.flatMap((g) => g.items.map((p) => p.name)),
  ).size;
  const [active, setActive] = useState(projectGroups[0].id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          )[0];
        if (hit) setActive(hit.target.id.replace("g-", ""));
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    projectGroups.forEach((g) => {
      const el = document.getElementById(`g-${g.id}`);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <main>
      <Seo
        title="Zubariel | Projects"
        ogTitle="Projects"
        description="Everything I've built or contributed to, from bots and web apps to tools, mods, and games."
        keywords="Zubariel, projects, developer, Rust, TypeScript, Discord bots, open source"
      />

      <BigHero
        kicker="// what I've built"
        lines={["Projects &", <span className="pfx-dim">Contributions</span>]}
        stats={[
          { value: total, label: "projects" },
          { value: projectGroups.length, label: "groups" },
        ]}
        sub={
          <>
            {total} things I've built, contributed to, or written, from a
            scripting language and a Rust operating system to bots, apps, mods,
            and a few games along the way.
          </>
        }
      />

      <nav className="pj-nav" aria-label="Project groups">
        <div className="pj-nav-in">
          {projectGroups.map((g) => (
            <button
              key={g.id}
              className={active === g.id ? "on" : ""}
              onClick={() =>
                document
                  .getElementById(`g-${g.id}`)
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              {g.title}
              <span className="mono">{g.items.length}</span>
            </button>
          ))}
        </div>
      </nav>

      {projectGroups.map((g, gi) =>
        g.id === "zerogrove" ? (
          <section
            key={g.id}
            id={`g-${g.id}`}
            className="section pj-section pj-zg"
          >
            <div className="pj-zg-head">
              <p className="kicker">
                <span className="pfx-n">{String(gi + 1).padStart(2, "0")}</span>{" "}
                {g.kicker}
              </p>
              <h2 className="pj-zg-title">
                <a
                  href="https://zerogrove.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  {g.title}
                </a>
              </h2>
              <div className="pj-zg-row">
                <p>
                  An independent company I founded, making bots, apps and tools
                  built to be used. All my biggest projects live here.
                </p>
                <a
                  href="https://zerogrove.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  Visit Zerogrove <i className="fa-solid fa-arrow-right" />
                </a>
              </div>
            </div>
            <a
              href="https://zerogrove.com"
              target="_blank"
              rel="noreferrer"
              className="pj-tile pj-zg-banner rise"
              data-cursor="big"
              data-tilt
            >
              <img
                src="https://zubs.me/images/zerogrove.png"
                alt="Zerogrove"
                loading="lazy"
              />
              <span className="pj-tile-shade" />
              <span className="pj-tile-info">
                <span className="pj-tile-cat mono">Independent Company</span>
                <span className="pj-tile-name">Zerogrove</span>
                <span className="pj-tile-desc">
                  One world tree, with every project growing as a branch.
                </span>
              </span>
              <i className="fa-solid fa-arrow-up-right pj-tile-arrow" />
            </a>
            <Bento items={g.items} />
          </section>
        ) : (
          <section key={g.id} id={`g-${g.id}`} className="section pj-section">
            <div className="section-head">
              <div>
                <p className="kicker">
                  <span className="pfx-n">
                    {String(gi + 1).padStart(2, "0")}
                  </span>{" "}
                  {g.kicker}
                </p>
                <h2>{g.title}</h2>
              </div>
              <span className="count">
                {String(g.items.length).padStart(2, "0")} project
                {g.items.length !== 1 ? "s" : ""}
              </span>
            </div>
            <Rows items={g.items} />
          </section>
        ),
      )}
    </main>
  );
}
