import { useEffect, useState } from "react";

const BOOT_LINES = [
  "init zubs.me",
  "mount /home/zub",
  "load bots, apps, tools",
  "compile vibes",
  "ready",
];

export function Boot({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const dur = 1500;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      setPct(Math.round(100 * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setLeaving(true), 180);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const id = setTimeout(onDone, 750);
    return () => clearTimeout(id);
  }, [leaving, onDone]);

  const shown = Math.min(BOOT_LINES.length, Math.floor(pct / 20) + 1);

  return (
    <div
      className={`fx-boot ${leaving ? "out" : ""}`}
      onClick={() => setLeaving(true)}
      aria-hidden="true"
    >
      <div className="fx-boot-log mono">
        {BOOT_LINES.slice(0, shown).map((l, i) => (
          <div key={l}>
            <span className="fx-boot-arrow">→</span> {l}
            <span className="fx-boot-ok">
              {i < shown - 1 || pct === 100 ? " ok" : " ..."}
            </span>
          </div>
        ))}
      </div>
      <div className="fx-boot-pct">{String(pct).padStart(3, "0")}</div>
      <div
        className="fx-boot-bar"
        style={{ transform: `scaleX(${pct / 100})` }}
      />
      <div className="fx-boot-skip mono">click to skip</div>
    </div>
  );
}
