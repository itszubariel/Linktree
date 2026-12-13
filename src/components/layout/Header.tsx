import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Baubles, SantaHat } from "../../themes";
import { IS_WIKI_HOST } from "../../pages/wikis/wikiContent";
import { NAV, mainHref } from "./nav-data";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const { pathname } = useLocation();

  const close = () => {
    if (!open || closing) return;
    setClosing(true);
    window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 550);
  };

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(false);
        setClosing(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("mm-lock");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.classList.remove("mm-lock");
      window.removeEventListener("keydown", onKey);
    };
  });

  useEffect(() => {
    setOpen(false);
    setClosing(false);
  }, [pathname]);

  return (
    <header className="header">
      <div className="nav-wrap">
        <Link to="/" className="brand">
          <span className="brand-mark">
            <img src="https://zubs.me/images/1pfp.jpg" alt="" />
          </span>
          <SantaHat className="hat-brand" />
          <span className="mono">zubariel</span>
        </Link>

        <Baubles />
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
          onClick={() => (open ? close() : setOpen(true))}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <span className="nav-burger-lines">
            <span />
            <span />
          </span>
        </button>
      </div>

      {open && <MobileMenu onClose={close} closing={closing} />}
    </header>
  );
}
