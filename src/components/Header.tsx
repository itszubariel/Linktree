import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { IS_WIKI_HOST, WIKI_HOME } from "../pages/wikis/wikiContent";

const NAV: { label: string; to: string; internal: boolean }[] = [
  { label: "Home", to: "/", internal: true },
  { label: "Portfolio", to: "/portfolio", internal: true },
  { label: "Wiki", to: WIKI_HOME, internal: true },
  { label: "Snippets", to: "/snippet", internal: true },
  { label: "Projects", to: "/projects", internal: true },
];

function mainHref(to: string): string {
  return IS_WIKI_HOST ? `https://zubs.me${to}` : to;
}

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="header">
      <div className="nav-wrap">
        <Link to="/" className="brand">
          <span className="brand-mark">
            <img src="https://zubs.me/images/1pfp.jpg" alt="" />
          </span>
          <span className="mono">zubariel</span>
        </Link>

        <nav className="nav-desktop">
          {NAV.map((n) => {
            const isWikiNav = n.label === "Wiki";
            if (isWikiNav) {
              return (
                <NavLink
                  key={n.label}
                  to={n.to}
                  end
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  {n.label}
                </NavLink>
              );
            }
            return IS_WIKI_HOST ? (
              <a key={n.label} href={mainHref(n.to)}>
                {n.label}
              </a>
            ) : (
              <NavLink
                key={n.label}
                to={n.to}
                end={n.to === "/"}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {n.label}
              </NavLink>
            );
          })}
        </nav>

        {IS_WIKI_HOST ? (
          <a href="https://zubs.me/contact" className="nav-cta nav-cta-desktop">
            Contact me <i className="fa-solid fa-arrow-right" />
          </a>
        ) : (
          <Link to="/contact" className="nav-cta nav-cta-desktop">
            Contact me <i className="fa-solid fa-arrow-right" />
          </Link>
        )}

        <button
          className="nav-burger"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <i className={open ? "fa-solid fa-xmark" : "fa-solid fa-bars"} />
        </button>
      </div>

      {open && (
        <div className="mobile-panel">
          {NAV.map((n) => {
            const isWikiNav = n.label === "Wiki";
            if (isWikiNav) {
              return (
                <NavLink
                  key={n.label}
                  to={n.to}
                  end
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                </NavLink>
              );
            }
            return IS_WIKI_HOST ? (
              <a
                key={n.label}
                href={mainHref(n.to)}
                onClick={() => setOpen(false)}
              >
                {n.label}
              </a>
            ) : (
              <NavLink key={n.label} to={n.to} onClick={() => setOpen(false)}>
                {n.label}
              </NavLink>
            );
          })}
          {IS_WIKI_HOST ? (
            <a href="https://zubs.me/contact" onClick={() => setOpen(false)}>
              Contact me
            </a>
          ) : (
            <Link to="/contact" onClick={() => setOpen(false)}>
              Contact me
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
