import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { themeDef, useSeason } from "../lib/season";
import { SantaHat } from "../components/Seasons";
import { CountUp, HScroll, Lines, Marquee } from "../lib/fx";
import { Seo } from "../components/Seo";

const IMG = "https://zubs.me/images";

const QUALIFICATIONS = [
  "Studying Computer Science at Western Sydney University",
  "Founder and developer of ZBR, a scripting language for Discord bots",
  "Wiki contributor, translator and staff member at BDFD",
  "Shipped web apps, extensions, and mods used by real people",
  "Built and maintain verified Discord bots and public APIs",
];

const OPEN_SOURCE = [
  "Maintainer of several personal open source projects across web tools, bots, and libraries",
  "Member of TypeSnippet & ZBRLang orgs on GitHub",
  "Contributed to rustlings, BDFD, and other open source projects",
  "Active in the open source community, helping others with code and project guidance",
];

const TECH = [
  "TypeScript",
  "Rust",
  "Python",
  "Java",
  "C",
  "C++",
  "SQL",
  "HTML",
  "CSS",
  "React",
  "Next.js",
  "Node.js",
  "PyTorch",
  "Vosk",
  "Fabric API",
  "Vite",
  "Docker",
  "PostgreSQL",
  "Supabase",
  "Git",
  "AWS",
  "Android SDK",
];

const FACTS = [
  { k: "name", v: "Zubariel" },
  { k: "pronouns", v: "he/him" },
  { k: "based in", v: "NSW, Australia" },
  { k: "speaks", v: "English, + a few more" },
  { k: "off the clock", v: "seinen anime, souls-likes, The 1975" },
  { k: "status", v: "online, probably working", live: true },
];

const STATS = [
  { value: "5K+", label: "GitHub contributions" },
  { value: "40+", label: "Pull requests merged" },
  { value: "80+", label: "Repositories maintained" },
  { value: "331+", label: "GitHub stars received" },
  { value: "5", label: "Years coding" },
  { value: "Rust", label: "Top language" },
];

const SKILLS = [
  { area: "Web apps", desc: "Full-stack sites, dashboards, and PWAs" },
  { area: "Language tooling", desc: "ZBR's interpreter and editor extensions" },
  { area: "Systems", desc: "Low-level and networking projects in Rust" },
  { area: "Bots & APIs", desc: "Verified Discord bots and public APIs" },
];

const EXPERIENCE = [
  {
    when: "Current",
    role: "Computer Science Student",
    org: "Western Sydney University",
    desc: "Studying computer science alongside building and shipping my own projects.",
  },
  {
    when: "2025 – now",
    role: "Founder & Lead Developer",
    org: "ZBR",
    desc: "Designing and building a Rust-powered scripting language for Discord bots, plus its website, editor extensions, dashboard, and support bot.",
  },
  {
    when: "2025 – now",
    role: "Staff, Wiki Contributor & Translator",
    org: "Bot Designer for Discord",
    desc: "Writing and translating documentation and helping users on a platform for building Discord bots without code, plus building tools for its community.",
  },
  {
    when: "2023 – now",
    role: "Freelance Developer",
    org: "Independent",
    desc: "Turning client ideas into finished products across web, apps, bots, and developer tools.",
  },
  {
    when: "2021 – now",
    role: "Independent Developer",
    org: "Open Source",
    desc: "Building and maintaining 30+ public repositories, from web apps and Discord bots to developer tools, mods, and games.",
  },
];

const TECH_ICONS: Record<string, string> = {
  TypeScript: "fa-solid fa-code",
  Rust: "fa-brands fa-rust",
  Python: "fa-brands fa-python",
  Java: "fa-brands fa-java",
  C: "fa-solid fa-code",
  "C++": "fa-solid fa-code",
  SQL: "fa-solid fa-database",
  HTML: "fa-brands fa-html5",
  CSS: "fa-brands fa-css3-alt",
  React: "fa-brands fa-react",
  "Next.js": "fa-solid fa-server",
  "Node.js": "fa-brands fa-node-js",
  PyTorch: "fa-solid fa-brain",
  Vosk: "fa-solid fa-wave-square",
  "Fabric API": "fa-solid fa-terminal",
  Vite: "fa-solid fa-bolt",
  Docker: "fa-brands fa-docker",
  PostgreSQL: "fa-solid fa-database",
  Supabase: "fa-solid fa-database",
  Git: "fa-brands fa-git-alt",
  AWS: "fa-brands fa-aws",
  "Android SDK": "fa-brands fa-android",
};

const PROJECTS = [
  {
    img: "zbr-website.png",
    alt: "ZBR",
    label: "Custom Scripting Language",
    title: "ZBR",
    desc: "The scripting language for Discord bots. Write commands as plain .zbr files, no boilerplate, no event handlers, no framework knowledge required.",
    tags: [
      { icon: "fa-brands fa-rust", label: "Rust" },
      { icon: "fa-brands fa-discord", label: "Serenity" },
      { icon: "fa-solid fa-database", label: "SQLite" },
    ],
    href: "https://zbrlang.tech",
  },
  {
    img: "zOS.png",
    alt: "zOS",
    label: "Operating System Kernel",
    title: "zOS",
    desc: "A hobby x86_64 kernel in Rust featuring VGA text mode, keyboard input, and a simple command shell.",
    tags: [
      { icon: "fa-brands fa-rust", label: "Rust" },
      { icon: "fa-solid fa-microchip", label: "Assembly" },
      { icon: "fa-solid fa-link", label: "Linker Script" },
    ],
    href: "https://github.com/itszubariel/zOS",
  },
  {
    img: "trackbirthdays.png",
    alt: "Track Birthdays",
    label: "PWA & Android App",
    title: "Track Birthdays",
    desc: "Never miss a birthday again. Track birthdays with push notifications, group organisation, AI gift ideas, and a clean dark UI.",
    tags: [
      { icon: "fa-solid fa-code", label: "TypeScript" },
      { icon: "fa-solid fa-bolt", label: "Vite" },
      { icon: "fa-solid fa-database", label: "Supabase" },
    ],
    href: "https://trackbirthdays.zubs.me",
  },
  {
    img: "bdtools.png",
    alt: "BDTools",
    label: "Web Application",
    title: "BDTools",
    desc: "Collection of free and open source web-based tools for Bot Designer for Discord (BDFD).",
    tags: [
      { icon: "fa-brands fa-js", label: "JavaScript" },
      { icon: "fa-brands fa-html5", label: "HTML" },
      { icon: "fa-brands fa-css3-alt", label: "Tailwind CSS" },
    ],
    href: "https://bdtools.xyz",
  },
  {
    img: "scrobbler.png",
    alt: "scrobbler",
    label: "Verified Discord Bot",
    title: "scrobbler",
    desc: "A Last.fm-powered Discord bot for tracking music activity, stats, and listening history.",
    tags: [
      { icon: "fa-solid fa-code", label: "TypeScript" },
      { icon: "fa-brands fa-discord", label: "Discord.js" },
      { icon: "fa-solid fa-database", label: "Prisma & PostgreSQL" },
    ],
    href: "https://scrobbler.is-a.bot",
  },
  {
    img: "statify.png",
    alt: "Statify",
    label: "VS Code Extension",
    title: "Statify",
    desc: "A Visual Studio Code extension that provides useful project statistics and insights directly inside your editor.",
    tags: [
      { icon: "fa-solid fa-code", label: "TypeScript" },
      { icon: "fa-brands fa-js", label: "JavaScript" },
      { icon: "fa-solid fa-code", label: "VS Code" },
    ],
    href: "https://marketplace.visualstudio.com/items?itemName=Statify.statify-vsc",
  },
];

const TESTIMONIALS: {
  quote: string;
  img: string | null;
  name: string;
  role: string;
  href: string | null;
}[] = [
  {
    quote:
      "Zubariel's one of those devs who just ships. Not just talks about stuff, actually builds it, puts it out there, and moves on to the next thing. The stuff he's made speaks for itself",
    img: "/images/stargraze-pfp.png",
    name: "riv",
    role: "Developer",
    href: "https://servermaker.xyz/developer",
  },
  {
    quote:
      "Working with Zubariel on Auora was genuinely one of the best dev experiences I've had. He just gets things done, properly. Clean code, fast turnaround, and he actually cares about what he's building",
    img: "/images/savior-pfp.png",
    name: "Saviour",
    role: "Developer & Partner at Auora HQ",
    href: null,
  },
  {
    quote:
      "Zubariel takes even a rough idea and runs with it in ways you wouldn't expect. Threw some vague design thoughts his way and he turned them into something that actually looked good and worked. Easy person to work with.",
    img: null,
    name: "Cam Brown",
    role: "Designer & Client",
    href: "https://github.com/cam-br0wn",
  },
  {
    quote:
      "Building Statify with Zubariel was pretty smooth honestly. He knows what he wants out of a project and he moves fast. The extension went from a rough idea to something genuinely useful in no time",
    img: null,
    name: "Oliver",
    role: "Developer & Client",
    href: null,
  },
];

function Quotes() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = TESTIMONIALS[i];

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(
      () => setI((n) => (n + 1) % TESTIMONIALS.length),
      7000,
    );
    return () => window.clearTimeout(id);
  }, [i, paused]);

  return (
    <div
      className={`pfq${paused ? " paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="pfq-stage">
        <span className="pfq-count mono">
          {String(i + 1).padStart(2, "0")} /{" "}
          {String(TESTIMONIALS.length).padStart(2, "0")}
        </span>
        <blockquote className="pfq-quote" key={i}>
          {t.quote.split(" ").map((w, k) => (
            <span
              key={k}
              className="pfq-w"
              style={{ animationDelay: `${k * 0.018}s` }}
            >
              {w}{" "}
            </span>
          ))}
        </blockquote>
        <div className="pfq-arrows">
          <button
            aria-label="Previous"
            onClick={() =>
              setI((n) => (n - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
            }
          >
            <i className="fa-solid fa-arrow-left" />
          </button>
          <button
            aria-label="Next"
            onClick={() => setI((n) => (n + 1) % TESTIMONIALS.length)}
          >
            <i className="fa-solid fa-arrow-right" />
          </button>
        </div>
      </div>

      <ul className="pfq-people">
        {TESTIMONIALS.map((p, k) => (
          <li key={p.name}>
            <div
              role="button"
              tabIndex={0}
              aria-pressed={k === i}
              className={`pfq-person${k === i ? " on" : ""}`}
              onClick={() => setI(k)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setI(k);
                }
              }}
            >
              <Avatar src={p.img} name={p.name} />
              <span className="pfq-who">
                <span className="pfq-name">{p.name}</span>
                <span className="pfq-role">{p.role}</span>
              </span>
              {p.href && (
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="pfq-link"
                  aria-label={`${p.name}'s profile`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <i className="fa-solid fa-arrow-up-right-from-square" />
                </a>
              )}
              {k === i && <span className="pfq-bar" key={`${i}-bar`} />}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Avatar({ src, name }: { src: string | null; name: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed)
    return (
      <span className="pf-cap-img pf-cap-initials" aria-hidden="true">
        {initials(name)}
      </span>
    );
  return (
    <img
      src={src}
      alt={name}
      className="pf-cap-img"
      onError={() => setFailed(true)}
    />
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function Head({
  n,
  kicker,
  title,
  aside,
}: {
  n: string;
  kicker: string;
  title: string;
  aside?: string;
}) {
  return (
    <div className="section-head pfx-head">
      <div>
        <p className="kicker">
          <span className="pfx-n">{n}</span> // {kicker}
        </p>
        <h2>{title}</h2>
      </div>
      {aside && <span className="count">{aside}</span>}
    </div>
  );
}

const SOCIALS = [
  {
    href: "https://github.zubs.me",
    icon: "fa-brands fa-github",
    label: "GitHub",
  },
  {
    href: "https://linkedin.zubs.me",
    icon: "fa-brands fa-linkedin-in",
    label: "LinkedIn",
  },
  {
    href: "https://discord.zubs.me",
    icon: "fa-brands fa-discord",
    label: "Discord",
  },
];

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
                <p className="pfx-xp-org mono">@ {e.org}</p>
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
