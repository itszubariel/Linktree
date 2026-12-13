import { useEffect, useRef, useState } from "react";
import type { Season } from "../types";
import { motionOk, pick, rnd } from "../utils";
import { BURST } from "../data/bursts";
import { MASCOT } from "../data/mascots";

export function ThemeFx({ season, main }: { season: Season; main: boolean }) {
  const layer = useRef<HTMLDivElement>(null);
  const [peek, setPeek] = useState(false);
  const [line, setLine] = useState(0);

  useEffect(() => {
    const el = layer.current;
    if (!el || !motionOk()) return;
    const glyphs = BURST[season];
    const spawn = (x: number, y: number, n: number, cls: string) => {
      for (let i = 0; i < n; i++) {
        const s = document.createElement("span");
        s.className = cls;
        s.textContent = pick(glyphs);
        const ang = (i / n) * Math.PI * 2 + Math.random() * 0.6;
        const d = rnd(50, 130);
        s.style.left = `${x}px`;
        s.style.top = `${y}px`;
        s.style.setProperty("--dx", `${Math.cos(ang) * d}px`);
        s.style.setProperty("--dy", `${Math.sin(ang) * d - 40}px`);
        s.style.setProperty("--r", `${rnd(-180, 180)}deg`);
        s.style.fontSize = `${rnd(14, 26)}px`;
        el.appendChild(s);
        setTimeout(() => s.remove(), 1100);
      }
    };
    const onDown = (e: PointerEvent) =>
      spawn(e.clientX, e.clientY, 9, "th-burst");
    let last = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const now = performance.now();
      if (now - last < 55) return;
      last = now;
      const s = document.createElement("span");
      s.className = "th-trail";
      s.textContent = pick(glyphs);
      s.style.left = `${e.clientX + rnd(-6, 6)}px`;
      s.style.top = `${e.clientY + rnd(-6, 6)}px`;
      el.appendChild(s);
      setTimeout(() => s.remove(), 900);
    };
    window.addEventListener("pointerdown", onDown);
    if (main) window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      el.replaceChildren();
    };
  }, [season, main]);

  useEffect(() => {
    setPeek(false);
    if (!main) return;
    let hide = 0;
    const show = () => {
      setPeek(true);
      setLine((l) => l + 1);
      clearTimeout(hide);
      hide = window.setTimeout(() => setPeek(false), 8000);
    };
    const first = window.setTimeout(show, 5000);
    const loop = window.setInterval(show, 32000);
    return () => {
      clearTimeout(first);
      clearTimeout(hide);
      clearInterval(loop);
    };
  }, [season, main]);

  const m = MASCOT[season];
  return (
    <>
      <div ref={layer} className="th-fx" aria-hidden="true" />
      {main && (
        <button
          type="button"
          className={`th-mascot${peek ? " on" : ""}`}
          aria-label="say hi"
          onClick={(e) => {
            e.stopPropagation();
            setLine((l) => l + 1);
            setPeek(true);
          }}
        >
          <span className="th-bubble mono">
            {m.lines[line % m.lines.length]}
          </span>
          <span className="th-mascot-e">{m.e}</span>
        </button>
      )}
    </>
  );
}
