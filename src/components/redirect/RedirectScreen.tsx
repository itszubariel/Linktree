import { useEffect, useState } from "react";
import type { RedirectTarget } from "../../data/redirects";

const DURATION = 3000;

export function RedirectScreen({ target }: { target: RedirectTarget }) {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const host = new URL(target.to).hostname.replace(/^www\./, "");

  const lines = [
    `resolving ${window.location.hostname.replace(/^www\./, "").split(".")[0]}.zubs.me`,
    `found ${target.handle} on ${target.name}`,
    `opening ${host}`,
    "see u there",
  ];

  useEffect(() => {
    document.title = `Zubariel → ${target.name}`;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      setPct(Math.round(100 * (1 - Math.pow(1 - t, 2.2))));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setLeaving(true);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  useEffect(() => {
    if (!leaving) return;
    const id = setTimeout(() => window.location.replace(target.to), 450);
    return () => clearTimeout(id);
  }, [leaving, target]);

  const shown = Math.min(lines.length, Math.floor(pct / 25) + 1);

  return (
    <div
      className={`fx-boot rd ${leaving ? "rd-out" : ""}`}
      onClick={() => setLeaving(true)}
    >
      <div className="fx-boot-log mono">
        {lines.slice(0, shown).map((l, i) => (
          <div key={l}>
            <span className="fx-boot-arrow">→</span> {l}
            <span className="fx-boot-ok">
              {i < shown - 1 || pct === 100 ? " ok" : " ..."}
            </span>
          </div>
        ))}
      </div>

      <div className="rd-main">
        <p className="rd-kicker mono">redirecting you to</p>
        <h1 className="rd-name">
          <i className={`${target.icon} rd-icon`} />
          {target.name}
        </h1>
        <a className="rd-url mono" href={target.to}>
          {host}
          <i className="fa-solid fa-arrow-up-right" />
        </a>
      </div>

      <div className="fx-boot-pct">{String(pct).padStart(3, "0")}</div>
      <div
        className="fx-boot-bar"
        style={{ transform: `scaleX(${pct / 100})` }}
      />
      <div className="fx-boot-skip mono">click to go now</div>
    </div>
  );
}
