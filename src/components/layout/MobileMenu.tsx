import { createPortal } from "react-dom";
import { NavLink } from "react-router-dom";
import { LocalTime } from "../../lib/fx";
import { IS_WIKI_HOST } from "../../pages/wikis/wikiContent";
import { NAV, SOCIALS, mainHref } from "./nav-data";

export function MobileMenu({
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
