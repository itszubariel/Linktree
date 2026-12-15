import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { shapeSprite } from "../engine/sprites";
import type { Shape } from "../engine/sprites";

const RISE = 70;
const BURST = 28;

const rnd = (a: number, b: number) => a + Math.random() * (b - a);

const urls = new Map<string, string>();

function src([shape, color]: [Shape, string], size = 128) {
  const key = shape + color + size;
  let u = urls.get(key);
  if (!u) {
    u = shapeSprite(shape, color, size).toDataURL();
    urls.set(key, u);
  }
  return u;
}

export function LoveBurst({
  big,
  small,
  shapes,
  onDone,
}: {
  big: string;
  small: string;
  shapes: [Shape, string][];
  onDone: () => void;
}) {
  const [leaving, setLeaving] = useState(false);

  const rise = useMemo(
    () =>
      Array.from({ length: RISE }, () => ({
        e: src(shapes[Math.floor(Math.random() * shapes.length)]),
        style: {
          left: `${rnd(-2, 98)}%`,
          width: `${rnd(1.8, 4.6)}rem`,
          animationDuration: `${rnd(2.6, 4.4)}s`,
          animationDelay: `${rnd(0, 1.6)}s`,
          "--sway": `${rnd(-60, 60)}px`,
          "--spin": `${rnd(-40, 40)}deg`,
        } as CSSProperties,
      })),
    [shapes],
  );

  const burst = useMemo(
    () =>
      Array.from({ length: BURST }, (_, i) => {
        const a = (i / BURST) * Math.PI * 2 + rnd(-0.1, 0.1);
        const d = rnd(28, 48);
        return {
          e: src(shapes[i % shapes.length]),
          style: {
            width: `${rnd(2.2, 4)}rem`,
            "--x": `${Math.cos(a) * d}vmax`,
            "--y": `${Math.sin(a) * d}vmax`,
            animationDelay: `${rnd(0.15, 0.35)}s`,
          } as CSSProperties,
        };
      }),
    [shapes],
  );

  useEffect(() => {
    const out = window.setTimeout(() => setLeaving(true), 5200);
    const root = document.documentElement;
    root.classList.add("lb-lock");
    const stop = (e: Event) => e.preventDefault();
    const keys = (e: KeyboardEvent) => {
      if (
        [
          " ",
          "PageDown",
          "PageUp",
          "ArrowDown",
          "ArrowUp",
          "Home",
          "End",
        ].includes(e.key)
      )
        e.preventDefault();
    };
    window.addEventListener("wheel", stop, { passive: false });
    window.addEventListener("touchmove", stop, { passive: false });
    window.addEventListener("keydown", keys);
    return () => {
      window.clearTimeout(out);
      root.classList.remove("lb-lock");
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchmove", stop);
      window.removeEventListener("keydown", keys);
    };
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const id = window.setTimeout(onDone, 700);
    return () => window.clearTimeout(id);
  }, [leaving, onDone]);

  return (
    <div
      className={`lb${leaving ? " out" : ""}`}
      onClick={() => setLeaving(true)}
      aria-live="polite"
    >
      <div className="lb-glow" />
      <div className="lb-rise" aria-hidden="true">
        {rise.map((h, i) => (
          <img key={i} src={h.e} alt="" style={h.style} />
        ))}
      </div>
      <div className="lb-burst" aria-hidden="true">
        {burst.map((h, i) => (
          <img key={i} src={h.e} alt="" style={h.style} />
        ))}
      </div>
      <div className="lb-msg">
        <span className="lb-heart" aria-hidden="true">
          <img src={src(shapes[0], 256)} alt="" />
        </span>
        <p className="lb-big">{big}</p>
        <p className="lb-small">{small}</p>
      </div>
    </div>
  );
}
