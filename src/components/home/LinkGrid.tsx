import { Link } from "react-router-dom";
import { WIKI_HOME } from "../../pages/wikis";

const EXPLORE = [
  {
    icon: "fa-solid fa-briefcase",
    title: "Portfolio",
    desc: "experience, skills & work",
    href: "/portfolio",
    internal: true,
  },
  {
    icon: "fa-solid fa-code",
    title: "Projects",
    desc: "everything i've built",
    href: "/projects",
    internal: true,
  },
  {
    icon: "fa-solid fa-scroll",
    title: "Wikis",
    desc: "mythology, folklore & notes",
    href: WIKI_HOME,
    internal: true,
  },
  {
    icon: "fa-solid fa-scissors",
    title: "Snippets",
    desc: "useful code scraps",
    href: "/snippet",
    internal: true,
  },
  {
    icon: "fa-solid fa-envelope",
    title: "Contact",
    desc: "get in touch",
    href: "/contact",
    internal: true,
  },
  {
    icon: "fa-solid fa-clapperboard",
    title: "Anime List",
    desc: "everything i've watched",
    href: "/anime-list",
    internal: true,
  },
  {
    icon: "fa-solid fa-book",
    title: "Manga List",
    desc: "everything i've read",
    href: "/manga-list",
    internal: true,
  },
];

const ELSEWHERE = [
  {
    icon: "fa-brands fa-github",
    label: "GitHub",
    href: "https://github.zubs.me",
  },
  {
    icon: "fa-brands fa-linkedin-in",
    label: "LinkedIn",
    href: "https://linkedin.zubs.me",
  },
  {
    icon: "fa-brands fa-discord",
    label: "Discord",
    href: "https://discord.zubs.me",
  },
  {
    icon: "fa-brands fa-youtube",
    label: "YouTube",
    href: "https://youtube.zubs.me",
  },
  {
    icon: "fa-brands fa-instagram",
    label: "Instagram",
    href: "https://insta.zubs.me",
  },
  {
    icon: "fa-brands fa-spotify",
    label: "Spotify",
    href: "https://spotify.zubs.me",
  },
];

export function LinkGrid() {
  return (
    <>
      <section id="explore" className="section">
        <div className="section-head">
          <div>
            <p className="kicker">// explore</p>
            <h2>Where to go</h2>
          </div>
          <span className="count">
            {String(EXPLORE.length).padStart(2, "0")} places
          </span>
        </div>

        <div className="idx">
          {EXPLORE.map((c, i) => (
            <Link
              key={c.href}
              to={c.href}
              className="idx-row rise"
              style={{ animationDelay: `${0.06 * i}s` }}
            >
              <span className="idx-num mono">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="idx-title">
                <span className="idx-title-a">{c.title}</span>
                <span className="idx-title-b" aria-hidden="true">
                  {c.title}
                </span>
              </span>
              <span className="idx-desc mono" data-scramble>
                {c.desc}
              </span>
              <i className={`${c.icon} idx-icon`} />
              <i className="fa-solid fa-arrow-right idx-arrow" />
            </Link>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <div>
            <p className="kicker">// elsewhere</p>
            <h2>Find me on the web</h2>
          </div>
        </div>

        <div className="web-grid">
          {ELSEWHERE.map((s, i) => (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="web-tile rise"
              style={{ animationDelay: `${0.05 * i}s` }}
            >
              <i className={`${s.icon} web-icon`} />
              <span className="web-label" data-scramble>
                {s.label}
              </span>
              <i className="fa-solid fa-arrow-up-right web-arrow" />
            </a>
          ))}
          <a
            href="https://sponsor.zubs.me"
            target="_blank"
            rel="noreferrer"
            className="web-tile web-sponsor rise"
            style={{ animationDelay: `${0.05 * ELSEWHERE.length}s` }}
          >
            <i className="fa-solid fa-heart web-icon" />
            <span className="web-label" data-scramble>
              Sponsor me on GitHub
            </span>
            <span className="web-sponsor-note mono">
              if my stuff helped u, it helps me keep building more
            </span>
            <i className="fa-solid fa-arrow-up-right web-arrow" />
          </a>
        </div>
      </section>
    </>
  );
}
