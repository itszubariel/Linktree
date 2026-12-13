import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { NavLink, Link, useLocation } from "react-router-dom";
import { LocalTime } from "../lib/fx";
import { Baubles, SantaHat } from "./Seasons";
import { IS_WIKI_HOST, WIKI_HOME } from "../pages/wikis/wikiContent";

const NAV: { label: string; to: string; internal: boolean }[] = [
  { label: "Home", to: "/", internal: true },
  { label: "Portfolio", to: "/portfolio", internal: true },
  { label: "Wiki", to: WIKI_HOME, internal: true },
  { label: "Snippets", to: "/snippet", internal: true },
  { label: "Projects", to: "/projects", internal: true },
];

const SOCIALS = [
  {
    label: "GitHub",
    icon: "fa-brands fa-github",
    href: "https://github.zubs.me",
  },
  {
    label: "Discord",
    icon: "fa-brands fa-discord",
    href: "https://discord.zubs.me",
  },
  {
    label: "LinkedIn",
    icon: "fa-brands fa-linkedin-in",
    href: "https://linkedin.zubs.me",
  },
  {
    label: "Instagram",
    icon: "fa-brands fa-instagram",
    href: "https://insta.zubs.me",
  },
  {
    label: "YouTube",
    icon: "fa-brands fa-youtube",
    href: "https://youtube.zubs.me",
  },
];

function MobileMenu({
  onClose,
  closing,
}: {
  onClose: () => void;
  closing: boolean;
}) {
  const items = [...NAV, { label: "Contact", to: "/contact", internal: true }];
  return createPortal(
    <div
      className={`mm${closing ? " out" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
    >
      <div className="mm-top">
        <span className="mono mm-kick">// menu</span>
        <button className="mm-x" onClick={onClose} aria-label="Close menu">
          <span />
          <span />
        </button>
      </div>
      <nav className="mm-links">
        {items.map((n, i) => {
          const style = { "--i": i } as React.CSSProperties;
          const inner = (
            <>
              <span className="mm-n mono">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="mm-label">{n.label}</span>
              <i className="fa-solid fa-arrow-right mm-arrow" />
            </>
          );
          if (IS_WIKI_HOST && n.label !== "Wiki")
            return (
              <a
                key={n.label}
                href={mainHref(n.to)}
                className="mm-link"
                style={style}
                onClick={onClose}
              >
                {inner}
              </a>
            );
          return (
            <NavLink
              key={n.label}
              to={n.to}
              end={n.to === "/" || n.label === "Wiki"}
              className={({ isActive }) =>
                `mm-link${isActive ? " active" : ""}`
              }
              style={style}
              onClick={onClose}
            >
              {inner}
            </NavLink>
          );
        })}
      </nav>
      <div className="mm-foot">
        <div className="mm-socials">
          {SOCIALS.map((so) => (
            <a
              key={so.href}
              href={so.href}
              target="_blank"
              rel="noreferrer"
              aria-label={so.label}
            >
              <i className={so.icon} />
            </a>
          ))}
        </div>
        <p className="mm-time mono">
          <span className="pulse-dot" /> <LocalTime /> in sydney
        </p>
      </div>
    </div>,
    document.body,
  );
}

function mainHref(to: string): string {
  return IS_WIKI_HOST ? `https://zubs.me${to}` : to;
}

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
