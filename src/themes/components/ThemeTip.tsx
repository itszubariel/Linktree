import { useEffect, useRef, useState } from "react";
import { isDefaulted, setSeason } from "../store";
import { themeDef } from "../defs";
import type { Season } from "../types";

const seenKey = (season: Season) => `zub-theme-tip:${season}`;

function seen(season: Season): boolean {
  try {
    return !!localStorage.getItem(seenKey(season));
  } catch {
    return true;
  }
}

function markSeen(season: Season) {
  try {
    localStorage.setItem(seenKey(season), "1");
  } catch {
    return;
  }
}

export function ThemeTip({ season }: { season: Season }) {
  const [tipFor, setTipFor] = useState<Season | null>(() =>
    isDefaulted() && !seen(season) ? season : null,
  );
  const [show, setShow] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const closing = useRef(false);
  const def = tipFor ? themeDef(tipFor) : null;

  useEffect(() => {
    if (!tipFor) return;
    let wait = 0;
    const id = window.setInterval(() => {
      if (document.documentElement.classList.contains("fx-booting")) return;
      window.clearInterval(id);
      wait = window.setTimeout(() => setShow(true), 1400);
    }, 250);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(wait);
    };
  }, [tipFor]);

  useEffect(() => {
    if (!tipFor || season === tipFor || closing.current) return;
    markSeen(tipFor);
    setTipFor(null);
    setShow(false);
  }, [season, tipFor]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("th-tip-on", show && !leaving);
    return () => root.classList.remove("th-tip-on");
  }, [show, leaving]);

  if (!show || !def || !tipFor) return null;

  const close = (after?: () => void) => {
    closing.current = true;
    markSeen(tipFor);
    setLeaving(true);
    window.setTimeout(() => {
      setShow(false);
      after?.();
    }, 350);
  };

  return (
    <div
      className={`th-tip${leaving ? " out" : ""}`}
      role="dialog"
      aria-label="Theme tip"
    >
      <button className="th-tip-x" onClick={() => close()} aria-label="Close">
        <i className="fa-solid fa-xmark" />
      </button>
      <p className="th-tip-kicker mono">// heads up</p>
      <p className="th-tip-title">
        it's <span>{def.label}</span> mode{" "}
        <span className="th-tip-glyph" aria-hidden="true" />
      </p>
      <p className="th-tip-body">
        the site's dressed up for the season. not ur vibe? switch themes or go
        back to plain anytime from the <b>theme</b> button at the bottom.
      </p>
      <div className="th-tip-actions">
        <button className="th-tip-keep" onClick={() => close()}>
          keep it
        </button>
        <button
          className="th-tip-plain"
          onClick={() => close(() => setSeason(null))}
        >
          go plain
        </button>
        <button
          className="th-tip-show mono"
          onClick={() =>
            close(() => window.dispatchEvent(new Event("zub:themes")))
          }
        >
          show me <i className="fa-solid fa-arrow-down" />
        </button>
      </div>
    </div>
  );
}
