import { Link } from "react-router-dom";
import { SantaHat, themeDef, useSeason } from "../../themes";
import { CountUp, HScroll, Lines, Marquee } from "../../lib/fx";
import { Seo } from "../../components/layout/Seo";
import {
  EXPERIENCE,
  FACTS,
  IMG,
  OPEN_SOURCE,
  PROJECTS,
  QUALIFICATIONS,
  SKILLS,
  SOCIALS,
  STATS,
  TECH,
  TECH_ICONS,
} from "./data";
import { Quotes } from "./Quotes";
import { Head, scrollToId } from "./Head";
import { TESTIMONIALS } from "./testimonials";

export function PortfolioPage() {
  const season = useSeason();
  const half = Math.ceil(TECH.length / 2);

  return (
    <main className="pfx">
      <Seo
        title="Zubariel | Portfolio"
        ogTitle="Portfolio"
        description="I'm a self-taught developer and CS student at Western Sydney University. Here's my experience, my skills, and some of my work."
        keywords="Zubariel, software developer, portfolio, Rust, TypeScript, React"
      />

      <section id="home" className="pfx-hero">
        <div className="pfx-meta rise">
          <span className="pfx-hello mono">
            <span className="pulse-dot" />{" "}
            {season
              ? `${themeDef(season)!.hello()} Zubariel.`
              : "Hello, I'm Zubariel."}
          </span>
          <span className="mono pfx-meta-r">portfolio — 2026</span>
        </div>

        <div className="pfx-hero-main">
          <h1 className="pfx-title">
            <Lines
              delay={0.1}
              step={0.12}
              lines={[
                "Self-Taught",
                <span className="pfx-dim">Developer &amp;</span>,
                <>
                  Creator<span className="pfx-dot">.</span>
                </>,
              ]}
            />
          </h1>

          <div className="pfx-avatar rise" style={{ animationDelay: "0.35s" }}>
            <div className="pf-ring-wrap" data-tilt>
              <SantaHat className="hat-ring" />
              <span className="pf-ring-spin" aria-hidden="true" />
              <img src={`${IMG}/1pfp.jpg`} alt="Zubariel's Profile" />
            </div>
          </div>
        </div>

        <div className="pfx-foot">
          <p className="pfx-intro rise" style={{ animationDelay: "0.5s" }}>
            I've been writing code for about five years, building web apps,
            Discord bots, developer tools, and a fair bit more. I'm currently
            studying Computer Science at{" "}
            <strong>Western Sydney University</strong>.
          </p>

          <div className="pfx-cta rise" style={{ animationDelay: "0.6s" }}>
            <Link to="/contact" className="btn btn-primary">
              <i className="fa-solid fa-paper-plane" /> Contact Me
            </Link>
            <button
              onClick={() => scrollToId("projects")}
              className="btn btn-ghost"
            >
              <i className="fa-solid fa-folder-open" /> View My Work
            </button>
          </div>

          <div className="pfx-socials rise" style={{ animationDelay: "0.7s" }}>
            {SOCIALS.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="pf-social"
              >
                <i className={s.icon} />
              </a>
            ))}
            <Link to="/contact" aria-label="Contact" className="pf-social">
              <i className="fa-solid fa-envelope" />
            </Link>
          </div>
        </div>
      </section>

      <section className="pfx-band" aria-label="By the numbers">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className="pfx-band-cell rise"
            style={{ animationDelay: `${i * 0.07}s` }}
          >
            <CountUp value={s.value} />
            <span className="pfx-band-label mono">{s.label}</span>
          </div>
        ))}
      </section>

      <section id="about" className="section pfx-split">
        <div className="pfx-split-l">
          <Head n="01" kicker="who I am" title="About Me" />
          <dl className="pfx-facts">
            {FACTS.map((f, i) => (
              <div
                key={f.k}
                className="pfx-fact rise"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <dt className="mono">
                  <span>{String(i + 1).padStart(2, "0")}</span> {f.k}
                </dt>
                <dd>
                  {f.live && <span className="pfx-fact-live" />}
                  {f.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="pfx-split-r">
          <div className="pfx-block">
            <h3 className="pfx-block-title mono">
              <i className="fa-solid fa-graduation-cap" /> qualifications
            </h3>
            <ol className="pfx-rows">
              {QUALIFICATIONS.map((q, i) => (
                <li
                  key={q}
                  className="pfx-row rise"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <span className="pfx-row-n mono">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{q}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="pfx-block">
            <h3 className="pfx-block-title mono">
              <i className="fa-solid fa-screwdriver-wrench" /> what I build
            </h3>
            <div className="pfx-build">
              {SKILLS.map((s, i) => (
                <div
                  key={s.area}
                  className="pfx-build-cell rise"
                  style={{ animationDelay: `${i * 0.06}s` }}
                >
                  <span className="pfx-build-area">{s.area}</span>
                  <span className="pfx-build-desc">{s.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pfx-block">
            <h3 className="pfx-block-title mono">
              <i className="fa-solid fa-code-branch" /> open source
            </h3>
            <ul className="pfx-git">
              {OPEN_SOURCE.map((o, i) => (
                <li
                  key={o}
                  className="rise"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <span className="pfx-git-hash mono">
                    {["a3f9c1e", "7b2d04f", "e91c5a2", "4fd8b37"][i % 4]}
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="pfx-tech" aria-label="Languages and tech">
        <Marquee
          items={TECH.slice(0, half)}
          icons={TECH_ICONS}
          className="pfx-tech-a"
        />
        <Marquee
          items={TECH.slice(half)}
          icons={TECH_ICONS}
          reverse
          className="pfx-tech-b"
        />
      </section>

      <section id="experience" className="section">
        <Head
          n="02"
          kicker="what I've been doing"
          title="Experience"
          aside={`${String(EXPERIENCE.length).padStart(2, "0")} roles`}
        />
        <ol className="pfx-xp">
          {EXPERIENCE.map((e, i) => (
            <li
              key={e.role + e.org}
              className="pfx-xp-row rise"
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <span className="pfx-xp-when mono">
                {i === 0 && <span className="pulse-dot" />} {e.when}
              </span>
              <div className="pfx-xp-main">
                <h3 className="pfx-xp-role">{e.role}</h3>
                <p className="pfx-xp-org mono">
                  @{" "}
                  {e.href ? (
                    <a
                      href={e.href}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: "inherit", textDecoration: "underline" }}
                    >
                      {e.org}
                    </a>
                  ) : (
                    e.org
                  )}
                </p>
              </div>
              <p className="pfx-xp-desc">{e.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="projects" className="pfx-projects">
        <HScroll
          head={
            <div className="pfx-hs-head">
              <Head
                n="03"
                kicker="things I've built"
                title="Featured Projects"
                aside="scroll →"
              />
            </div>
          }
        >
          {PROJECTS.map((p, i) => (
            <a
              key={p.title}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="hs-card"
              data-cursor="big"
            >
              <div className="hs-cover">
                <img src={`${IMG}/${p.img}`} alt={p.alt} loading="lazy" />
                <span className="hs-num mono">
                  {String(i + 1).padStart(2, "0")} /{" "}
                  {String(PROJECTS.length).padStart(2, "0")}
                </span>
              </div>
              <div className="hs-body">
                <div className="hs-top">
                  <h3 className="hs-title">{p.title}</h3>
                  <i className="fa-solid fa-arrow-up-right hs-arrow" />
                </div>
                <p className="hs-label mono">{p.label}</p>
                <p className="hs-desc">{p.desc}</p>
                <div className="project-tech">
                  {p.tags.map((t) => (
                    <span key={t.label} className="tech-tag">
                      <i className={t.icon} /> {t.label}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
          <Link to="/projects" className="hs-card hs-more" data-cursor="big">
            <span className="hs-more-big">
              Everything
              <br />
              else
            </span>
            <span className="hs-more-sub mono">
              see all projects <i className="fa-solid fa-arrow-right" />
            </span>
          </Link>
        </HScroll>
      </section>

      <section id="testimonials" className="section">
        <Head
          n="04"
          kicker="kind words"
          title="What Others Say"
          aside={String(TESTIMONIALS.length).padStart(2, "0")}
        />
        <div className="rise">
          <Quotes />
        </div>
      </section>

      <section className="pfx-end fx-reveal">
        <p className="kicker mono">
          <span className="pfx-n">05</span> // what's next
        </p>
        <h2 className="pfx-end-title">
          <Lines
            lines={["Got something", <span className="pfx-dim">in mind?</span>]}
          />
        </h2>
        <Link to="/contact" className="pfx-end-btn fx-magnet" data-cursor="big">
          <span>Let's talk</span>
          <i className="fa-solid fa-arrow-right" />
        </Link>
      </section>
    </main>
  );
}
