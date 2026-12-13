import { useEffect, useMemo, useRef, useState } from "react";
import { Seo } from "../components/layout/Seo";

const TABS = [
  "call me",
  "nvm",
  "she's fine",
  "milk run",
  "brb",
  "since 2009",
];

const DETAILS: [string, string][] = [
  ["Last seen", "“just popping out for milk”"],
  ["Height", "unknown"],
  ["Hair", "unknown"],
  ["Reward", "$0.00"],
];

export function MomPage() {
  const [torn, setTorn] = useState<boolean[]>(() => TABS.map(() => false));
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const light = useRef<HTMLDivElement>(null);

  const drops = useMemo(
    () =>
      Array.from({ length: 70 }, () => ({
        left: Math.random() * 100,
        delay: -Math.random() * 2,
        dur: 0.55 + Math.random() * 0.5,
        h: 40 + Math.random() * 60,
        o: 0.08 + Math.random() * 0.22,
      })),
    [],
  );

  useEffect(() => {
    const el = light.current;
    if (!el) return;
    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    const apply = () => {
      raf = 0;
      el.style.setProperty("--lx", `${x}px`);
      el.style.setProperty("--ly", `${y}px`);
    };
    apply();
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const start = (e: PointerEvent) => {
      if ((e.target as Element).closest(".mom-music")) return;
      window.removeEventListener("pointerdown", start);
      const a = audio.current;
      if (a && a.paused) a.play().then(() => setPlaying(true)).catch(() => {});
    };
    window.addEventListener("pointerdown", start);
    return () => window.removeEventListener("pointerdown", start);
  }, []);

  function toggleMusic(e: React.MouseEvent) {
    e.stopPropagation();
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => {});
    else {
      a.pause();
      setPlaying(false);
    }
  }

  function tear(i: number) {
    setTorn((t) => t.map((v, j) => (j === i ? true : v)));
  }

  const left = torn.filter((t) => !t).length;

  return (
    <main className="mom">
      <Seo
        title="MISSING"
        ogTitle="MISSING: Mom"
        description="Have you seen my mom? Actually, never mind."
      />

      <div className="mom-wall" aria-hidden="true" />
      <div className="mom-rain" aria-hidden="true">
        {drops.map((d, i) => (
          <i
            key={i}
            style={{
              left: `${d.left}%`,
              height: `${d.h}px`,
              opacity: d.o,
              animationDuration: `${d.dur}s`,
              animationDelay: `${d.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="mom-stage">
        <span className="mom-pin" aria-hidden="true" />
        <article className="mom-poster">
          <span className="mom-tape mom-tape-l" aria-hidden="true" />
          <span className="mom-tape mom-tape-r" aria-hidden="true" />

          <h1 className="mom-missing">Missing</h1>

          <div className="mom-photo" aria-label="No photo available">
            <span className="mom-static" aria-hidden="true" />
            <span className="mom-q">?</span>
            <span className="mom-photo-cap">no photo available</span>
          </div>

          <h2 className="mom-name">Mom</h2>

          <dl className="mom-details">
            {DETAILS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <p className="mom-plea">If seen, please...</p>

          <div className="mom-stamp" role="note">
            Actually,
            <br />
            never mind.
          </div>

          <div className="mom-tabs">
            {TABS.map((t, i) => (
              <button
                key={t}
                className={`mom-tab${torn[i] ? " torn" : ""}`}
                onClick={() => tear(i)}
                disabled={torn[i]}
                aria-label={`Tear off: ${t}`}
                style={{ "--r": `${(i % 2 ? 1 : -1) * (8 + i * 3)}deg` } as React.CSSProperties}
              >
                <span>{t}</span>
              </button>
            ))}
          </div>
        </article>

        <p className="mom-hint mono">
          {left === 0
            ? "you took all the tabs. nobody's calling."
            : "tear off a number ↑"}
        </p>
      </div>

      <div className="mom-light" ref={light} aria-hidden="true" />

      <button
        className={`mom-music mono${playing ? " on" : ""}`}
        onClick={toggleMusic}
      >
        <span className="mom-disc" aria-hidden="true" />
        {playing ? "sad music: on" : "play sad music"}
      </button>

      <audio ref={audio} src="/mom/music.mp3" loop preload="none" />
    </main>
  );
}
