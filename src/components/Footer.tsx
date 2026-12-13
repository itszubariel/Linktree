import { THEMES, setSeason, themeDef, useSeason } from "../lib/season";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { IS_WIKI_HOST, getWikis, getWiki } from "../pages/wikis/wikiContent";
import { projectGroups } from "../data/projects";
import { SNIPPET_CATEGORIES } from "../data/snippets";
import { LocalTime, SpinBadge } from "../lib/fx";

const MORE = [
  { label: "Anime list", to: "/anime-list" },
  { label: "Manga list", to: "/manga-list" },
];

const ELSEWHERE = [
  { label: "GitHub", href: "https://github.zubs.me" },
  { label: "Discord", href: "https://discord.zubs.me" },
  { label: "LinkedIn", href: "https://linkedin.zubs.me" },
  { label: "Instagram", href: "https://insta.zubs.me" },
  { label: "YouTube", href: "https://youtube.zubs.me" },
];

const NAME = "ZUBARIEL";

const NUMBERS = [
  { n: "5+", label: "years writing code" },
  {
    n: String(
      new Set(projectGroups.flatMap((g) => g.items.map((p) => p.name))).size,
    ),
    label: "projects",
  },
  {
    n: String(SNIPPET_CATEGORIES.reduce((s, c) => s + c.snippets.length, 0)),
    label: "code snippets",
  },
  {
    n: String(
      getWikis().reduce((s, w) => s + (getWiki(w.slug)?.pages.length ?? 0), 0),
    ),
    label: "wiki pages",
  },
];

const sydneyHour = () =>
  Number(
    new Date().toLocaleString("en-AU", {
      timeZone: "Australia/Sydney",
      hour: "numeric",
      hour12: false,
    }),
  ) % 24;

const HOURLY = [
  "awake for no reason. pushing to prod.",
  "“one more commit” (it's been six)",
  "fighting a bug that only exists at 2am",
  "asleep. dreaming in typescript.",
  "asleep. please do not ping.",
  "asleep, or reading docs in bed. same thing.",
  "alarm went off. ignored it. twice.",
  "awake, technically. not legally.",
  "coffee first. personality later.",
  "clocked in at work, pretending to be a morning person",
  "at work. answering “quick questions” that aren't quick",
  "at work, mentally refactoring something",
  "lunch. eating at my desk like a gremlin.",
  "at uni or at work. sometimes both, somehow.",
  "in a lecture, writing side project ideas in the margins",
  "at work, watching the clock pretend to move",
  "commuting home with 37 tabs still open in my head",
  "free at last. opening vs code immediately.",
  "dinner, then “just a quick fix”",
  "building something i'll show nobody until it's perfect",
  "deep in a side project. send snacks.",
  "watching anime “for one episode”",
  "episode four. this is fine.",
  "should be asleep. opening the laptop instead.",
];

function useSydneyHour() {
  const [h, setH] = useState(sydneyHour);
  useEffect(() => {
    const id = setInterval(() => setH(sydneyHour()), 60_000);
    return () => clearInterval(id);
  }, []);
  return h;
}

const UPDATED = new Date(__BUILD_DATE__).toLocaleDateString("en-AU", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

function Numbers() {
  return (
    <div className="ft-nums">
      <span className="mono ft-kick">// by the numbers</span>
      {NUMBERS.map((x) => (
        <p key={x.label} className="ft-num">
          <b>{x.n}</b> <span>{x.label}</span>
        </p>
      ))}
    </div>
  );
}

function PageLink({
  to,
  children,
  className,
}: {
  to: string;
  children: React.ReactNode;
  className?: string;
}) {
  return IS_WIKI_HOST ? (
    <a href={`https://zubs.me${to}`} className={className}>
      {children}
    </a>
  ) : (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
}

export function Footer() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "") || "/";
  const isHome = !IS_WIKI_HOST && path === "/";
  const showCta = isHome;
  const hour = useSydneyHour();
  const status = HOURLY[hour];
  const season = useSeason();
  const [picker, setPicker] = useState(false);
  const pickerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!picker) return;
    const onDown = (e: PointerEvent) => {
      if (!pickerRef.current?.contains(e.target as Node)) setPicker(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPicker(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [picker]);
  const theme = themeDef(season);
  const fact = theme?.fact() ?? null;

  return (
    <footer className="footer ft">
      <div className="ft-in">
        {showCta && (
          <div className="ft-cta fx-reveal">
            <span className="mono ft-kick">// you made it to the bottom</span>
            <PageLink to="/contact" className="ft-big">
              <span className="ft-big-line">Let's build</span>
              <span className="ft-big-line">
                <span>
                  something<span className="ft-big-dot">.</span>
                </span>
                <span className="ft-big-arrow" aria-hidden="true">
                  <i className="fa-solid fa-arrow-right" />
                </span>
              </span>
            </PageLink>
          </div>
        )}

        <div
          className={`ft-cols${isHome ? " ft-cols-home" : ""}${showCta ? "" : " ft-cols-flush"}`}
        >
          {!isHome && (
            <>
              <nav className="ft-col" aria-label="More pages">
                <span className="mono ft-kick">// more</span>
                {MORE.map((p) => (
                  <PageLink key={p.to} to={p.to} className="ft-link">
                    <span data-text={p.label}>{p.label}</span>
                  </PageLink>
                ))}
                <Numbers />
              </nav>
              <nav className="ft-col" aria-label="Elsewhere">
                <span className="mono ft-kick">// elsewhere</span>
                {ELSEWHERE.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="ft-link"
                  >
                    <span data-text={l.label}>{l.label}</span>
                    <i className="fa-solid fa-arrow-up-right ft-ext" />
                  </a>
                ))}
              </nav>
            </>
          )}
          <div className="ft-col">
            <span className="mono ft-kick">// right now</span>
            <p className="ft-now">
              <span className="pulse-dot" /> it's <LocalTime /> in sydney
            </p>
            <dl className="ft-facts">
              <div>
                <dt className="mono">status</dt>
                <dd className="ft-status" key={status}>
                  {status}
                </dd>
              </div>
              {fact && (
                <div className="ft-xmas">
                  <dt className="mono">{fact.k}</dt>
                  <dd>{fact.v}</dd>
                </div>
              )}
              <div>
                <dt className="mono">site updated</dt>
                <dd>{UPDATED}</dd>
              </div>
              <div>
                <dt className="mono">made with</dt>
                <dd>react, typescript &amp; too many animations</dd>
              </div>
            </dl>
          </div>
          {isHome && (
            <div className="ft-col">
              <Numbers />
            </div>
          )}
          <div className="ft-col ft-top">
            <SpinBadge
              text="BACK TO TOP · BACK TO TOP · "
              icon="fa-arrow-up"
              label="Back to top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            />
          </div>
        </div>
      </div>

      <div className="ft-giant fx-reveal" aria-hidden="true" data-cursor="big">
        {NAME.split("").map((c, i) => (
          <span
            key={i}
            className={i >= 3 ? "ft-full" : ""}
            data-c={c}
            style={{ "--i": i } as React.CSSProperties}
          >
            {c}
          </span>
        ))}
      </div>

      <div className="ft-bottom mono">
        <span>© 2026 · built by @_zubr.l</span>
        <span className="ft-bottom-mid">
          black, white &amp; a lot of {theme?.drink ?? "coffee"}
        </span>
        <span className="ft-bottom-r">
          <span className="ft-theme" ref={pickerRef}>
            <button
              className={`ft-season${season ? " on" : ""}`}
              onClick={() => setPicker((o) => !o)}
              aria-expanded={picker}
            >
              <i
                className={
                  THEMES.find((t) => t.id === season)?.icon ??
                  "fa-solid fa-circle-half-stroke"
                }
              />
              theme: {theme?.label ?? "default"}
            </button>
            {picker && (
              <span className="ft-theme-menu" role="menu">
                {THEMES.map((t) => (
                  <span key={t.label} className="ft-theme-item">
                    <button
                      role="menuitemradio"
                      aria-checked={season === t.id}
                      className={season === t.id ? "on" : ""}
                      onClick={() => {
                        setSeason(t.id);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                        setPicker(false);
                      }}
                    >
                      <i className={t.icon} /> {t.label}
                    </button>
                  </span>
                ))}
              </span>
            )}
          </span>
          <button
            className="ft-q"
            onClick={() => window.dispatchEvent(new Event("zub:secrets"))}
            aria-label="?"
          >
            ?
          </button>
        </span>
      </div>
    </footer>
  );
}
