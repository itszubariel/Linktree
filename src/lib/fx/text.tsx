import { useEffect, useRef, useState } from "react";
import { reduced } from "./utils";

export function SplitText({
  text,
  delay = 0,
  step = 0.045,
  className,
}: {
  text: string;
  delay?: number;
  step?: number;
  className?: string;
}) {
  return (
    <span className={`fx-split ${className ?? ""}`} aria-label={text}>
      {text.split("").map((ch, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="fx-char"
          style={{ animationDelay: `${delay + i * step}s` }}
        >
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

export function Lines({
  lines,
  delay = 0,
  step = 0.1,
}: {
  lines: React.ReactNode[];
  delay?: number;
  step?: number;
}) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className="fx-line">
          <span
            className="fx-line-in"
            style={{ animationDelay: `${delay + i * step}s` }}
          >
            {l}
          </span>
        </span>
      ))}
    </>
  );
}

export function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(m ? 0 : null);

  useEffect(() => {
    if (!m || !ref.current) return;
    const target = Number(m[1]);
    if (reduced()) {
      setN(target);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1400;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / dur);
        setN(Math.round(target * (1 - Math.pow(1 - t, 4))));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className="pf-stat-value">
      {m ? `${n}${m[2]}` : value}
    </span>
  );
}
