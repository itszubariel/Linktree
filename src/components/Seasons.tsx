import { useEffect, useRef, useState, type ReactElement } from "react";
import { useLocation } from "react-router-dom";
import { useSeason, type Season } from "../lib/season";

const motionOk = () =>
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const MAIN = new Set([
  "/",
  "/portfolio",
  "/projects",
  "/wiki",
  "/snippet",
  "/contact",
  "/anime-list",
  "/manga-list",
]);

type Kind =
  | "snow"
  | "petals"
  | "leaves"
  | "hearts"
  | "confetti"
  | "lanterns"
  | "embers"
  | "motes"
  | "stars"
  | "rain";

interface Engine {
  kind: Kind;
  density: number;
  fireworks?: string[];
  bats?: boolean;
  shooting?: boolean;
  glyphs?: string[];
}

const ENGINES: Record<Season, Engine> = {
  winter: { kind: "snow", density: 1 },
  halloween: { kind: "embers", density: 0.45, bats: true },
  lunar: {
    kind: "lanterns",
    density: 0.22,
    fireworks: ["#ff4d4d", "#ffd36b", "#ffb03a", "#fff1c1"],
  },
  nye: {
    kind: "confetti",
    density: 0.55,
    fireworks: ["#ffd36b", "#ffffff", "#7fd6ff", "#ff7ac8", "#b18cff"],
  },
  valentine: { kind: "hearts", density: 0.35 },
  spring: { kind: "petals", density: 0.55 },
  summer: { kind: "motes", density: 0.4 },
  autumn: { kind: "leaves", density: 0.3 },
  space: { kind: "stars", density: 1.4, shooting: true },
  rain: { kind: "rain", density: 1.1 },
  feli: {
    kind: "hearts",
    density: 0.5,
    glyphs: ["🎀", "💗", "💕", "🩷", "✨", "🍵", "💖", "💗"],
  },
  aera: {
    kind: "hearts",
    density: 0.45,
    glyphs: ["💜", "✨", "🎶", "🫧", "🦋", "🎵", "💜", "🎤"],
    fireworks: ["#b18cff", "#e0c3ff", "#ffffff", "#8a5cff", "#ff9ee6"],
  },
};

const HANG: Partial<Record<Season, string[]>> = {
  halloween: ["🕷️", "🦇", "🕸️", "🕷️", "🦇"],
  lunar: ["🏮", "🧧", "🏮", "🧧", "🏮"],
  nye: ["🎈", "🪩", "⭐", "🪩", "🎈"],
  valentine: ["💗", "💌", "💖", "💌", "💗"],
  spring: ["🌸", "🦋", "🌷", "🦋", "🌸"],
  summer: ["🐚", "🌴", "🍉", "⭐", "🐚"],
  autumn: ["🍁", "🍂", "🌰", "🍂", "🍁"],
  space: ["🪐", "🌙", "⭐", "🛸", "🌍"],
  rain: ["☂️", "💧", "🌧", "💧", "☂️"],
  feli: ["🎀", "💗", "🍓", "💗", "🎀"],
  aera: ["💜", "🎤", "🦋", "🎸", "💜"],
};

const sprites = new Map<string, HTMLCanvasElement>();
function sprite(glyph: string, size = 48) {
  const key = glyph + size;
  let c = sprites.get(key);
  if (c) return c;
  c = document.createElement("canvas");
  c.width = c.height = size;
  const x = c.getContext("2d")!;
  x.font = `${size * 0.8}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillText(glyph, size / 2, size / 2 + size * 0.05);
  sprites.set(key, c);
  return c;
}

interface P {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  rot: number;
  vr: number;
  a: number;
  ph: number;
  c: string;
  g?: string;
  life?: number;
}

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const rnd = (a: number, b: number) => a + Math.random() * (b - a);

function startEngine(cv: HTMLCanvasElement, e: Engine, scale: number) {
  const ctx = cv.getContext("2d");
  if (!ctx) return () => {};
  let w = 0;
  let h = 0;
  let raf = 0;
  let t = 0;
  let ps: P[] = [];
  let sparks: P[] = [];
  let bats: P[] = [];
  let streaks: P[] = [];
  let rings: P[] = [];
  let nextBoom = 60;
  let nextBat = 200;
  let nextStreak = 120;

  const make = (fresh: boolean): P => {
    const p: P = {
      x: Math.random() * w,
      y: Math.random() * h,
      vx: 0,
      vy: 0,
      r: 1,
      rot: Math.random() * Math.PI * 2,
      vr: 0,
      a: 1,
      ph: Math.random() * Math.PI * 2,
      c: "#fff",
    };
    switch (e.kind) {
      case "rain":
        p.r = rnd(10, 24);
        p.vy = rnd(10, 15);
        p.vx = -p.vy * 0.12;
        p.a = rnd(0.18, 0.5);
        p.x = rnd(0, w + 200);
        if (fresh) p.y = rnd(-120, -10);
        break;
      case "snow":
        p.r = rnd(0.6, 2.8);
        p.vy = 0.25 + p.r * 0.32 + Math.random() * 0.3;
        p.a = rnd(0.35, 0.95);
        if (fresh) p.y = -10;
        break;
      case "petals":
        p.r = rnd(3, 6.5);
        p.vy = rnd(0.5, 1.2);
        p.vx = rnd(0.2, 0.8);
        p.vr = rnd(-0.03, 0.03);
        p.c = pick(["#ffc2d9", "#ffd6e6", "#ffe9f1", "#ffb3cf", "#fff4f8"]);
        p.a = rnd(0.65, 1);
        if (fresh) p.y = -12;
        break;
      case "leaves":
        p.r = rnd(16, 30);
        p.vy = rnd(0.6, 1.3);
        p.vx = rnd(-0.3, 0.5);
        p.vr = rnd(-0.025, 0.025);
        p.g = pick(["🍂", "🍁", "🍂", "🍁", "🌰"]);
        p.a = rnd(0.75, 1);
        if (fresh) p.y = -30;
        break;
      case "hearts":
        p.r = rnd(10, 24);
        p.vy = -rnd(0.35, 0.9);
        p.g = pick(e.glyphs ?? ["💗", "💖", "💕", "🤍", "💘"]);
        p.a = rnd(0.55, 0.95);
        if (fresh) p.y = h + 30;
        break;
      case "confetti":
        p.r = rnd(4, 8);
        p.vy = rnd(0.9, 2);
        p.vx = rnd(-0.4, 0.4);
        p.vr = rnd(-0.12, 0.12);
        p.c = pick([
          "#ffd36b",
          "#ffffff",
          "#7fd6ff",
          "#ff7ac8",
          "#b18cff",
          "#9dffb0",
        ]);
        if (fresh) p.y = -10;
        break;
      case "lanterns":
        p.r = rnd(7, 15);
        p.vy = -rnd(0.25, 0.6);
        p.vx = rnd(-0.15, 0.15);
        p.a = rnd(0.55, 0.95);
        if (fresh) p.y = h + 40;
        break;
      case "embers":
        p.r = rnd(0.8, 2.4);
        p.vy = -rnd(0.3, 1);
        p.vx = rnd(-0.3, 0.3);
        p.c = pick(["#ff8a2b", "#ffb347", "#ff5e1a", "#c77dff"]);
        p.a = rnd(0.4, 1);
        if (fresh) p.y = h + 10;
        break;
      case "motes":
        p.r = rnd(1, 3.2);
        p.vy = -rnd(0.08, 0.35);
        p.vx = rnd(-0.15, 0.25);
        p.c = pick(["#ffe7a3", "#fff3cf", "#ffd27a"]);
        p.a = rnd(0.25, 0.8);
        if (fresh) p.y = h + 10;
        break;
      case "stars":
        p.r = rnd(0.4, 1.8);
        p.a = rnd(0.3, 1);
        p.vr = rnd(0.2, 1);
        p.vy = p.r * 0.06;
        p.c = pick(["#ffffff", "#dfe6ff", "#ffe9c9", "#c9e4ff"]);
        break;
    }
    return p;
  };

  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    cv.width = w * dpr;
    cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(170, (w * h) / 9000) * e.density * scale);
    ps = Array.from({ length: n }, () => make(false));
  };

  const boom = () => {
    const x = rnd(w * 0.12, w * 0.88);
    const y = rnd(h * 0.12, h * 0.45);
    const c = pick(e.fireworks!);
    const n = 46 + Math.floor(Math.random() * 30);
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2;
      const sp = rnd(1.4, 3.6);
      sparks.push({
        x,
        y,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp,
        r: rnd(1, 2.2),
        rot: 0,
        vr: 0,
        a: 1,
        ph: 0,
        c: Math.random() < 0.2 ? "#ffffff" : c,
        life: rnd(55, 85),
      });
    }
  };

  const tick = () => {
    t += 0.01;
    ctx.clearRect(0, 0, w, h);
    const sy = window.scrollY;

    for (const p of ps) {
      switch (e.kind) {
        case "rain": {
          p.y += p.vy;
          p.x += p.vx;
          if (p.y > h) {
            if (Math.random() < 0.5)
              rings.push({ ...p, y: h - rnd(0, 40), r: 1, life: 18 });
            Object.assign(p, make(true));
          }
          ctx.globalAlpha = p.a;
          ctx.strokeStyle = "#cfe3ff";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * (p.r / p.vy), p.y - p.r);
          ctx.stroke();
          break;
        }
        case "snow": {
          p.y += p.vy;
          p.x += Math.sin(t * 0.9 + p.ph) * 0.45;
          if (p.y > h + 6) Object.assign(p, make(true));
          ctx.globalAlpha = p.a;
          ctx.fillStyle = "#fff";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          break;
        }
        case "petals": {
          p.y += p.vy;
          p.x += p.vx + Math.sin(t * 1.3 + p.ph) * 0.7;
          p.rot += p.vr + Math.sin(t + p.ph) * 0.01;
          if (p.y > h + 12 || p.x > w + 20)
            Object.assign(p, make(true), { x: rnd(-w * 0.3, w) });
          ctx.save();
          ctx.globalAlpha = p.a;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.scale(1, 0.55 + Math.sin(t * 3 + p.ph) * 0.35);
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.moveTo(0, -p.r);
          ctx.quadraticCurveTo(p.r * 1.1, -p.r * 0.2, 0, p.r);
          ctx.quadraticCurveTo(-p.r * 1.1, -p.r * 0.2, 0, -p.r);
          ctx.fill();
          ctx.restore();
          break;
        }
        case "leaves": {
          p.y += p.vy;
          p.x += p.vx + Math.sin(t * 1.1 + p.ph) * 1.1;
          p.rot += p.vr + Math.sin(t * 1.4 + p.ph) * 0.02;
          if (p.y > h + 30) Object.assign(p, make(true));
          ctx.save();
          ctx.globalAlpha = p.a;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.scale(Math.cos(t * 2 + p.ph), 1);
          ctx.drawImage(sprite(p.g!), -p.r / 2, -p.r / 2, p.r, p.r);
          ctx.restore();
          break;
        }
        case "hearts": {
          p.y += p.vy;
          p.x += Math.sin(t * 1.2 + p.ph) * 0.6;
          if (p.y < -30) Object.assign(p, make(true));
          const fade = Math.min(1, p.y / (h * 0.35));
          ctx.globalAlpha = p.a * Math.max(0, fade);
          ctx.drawImage(sprite(p.g!), p.x - p.r / 2, p.y - p.r / 2, p.r, p.r);
          break;
        }
        case "confetti": {
          p.y += p.vy;
          p.x += p.vx + Math.sin(t * 2 + p.ph) * 0.5;
          p.rot += p.vr;
          if (p.y > h + 10) Object.assign(p, make(true));
          ctx.save();
          ctx.globalAlpha = 0.9;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.scale(1, Math.cos(t * 6 + p.ph));
          ctx.fillStyle = p.c;
          ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
          ctx.restore();
          break;
        }
        case "lanterns": {
          p.y += p.vy;
          p.x += p.vx + Math.sin(t * 0.7 + p.ph) * 0.25;
          if (p.y < -40) Object.assign(p, make(true));
          const flick = 0.85 + Math.sin(t * 8 + p.ph) * 0.15;
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3);
          g.addColorStop(0, `rgba(255,170,60,${0.45 * p.a * flick})`);
          g.addColorStop(1, "rgba(255,120,40,0)");
          ctx.globalAlpha = 1;
          ctx.fillStyle = g;
          ctx.fillRect(p.x - p.r * 3, p.y - p.r * 3, p.r * 6, p.r * 6);
          ctx.globalAlpha = p.a;
          ctx.fillStyle = "#ff9a3d";
          ctx.beginPath();
          ctx.moveTo(p.x - p.r * 0.55, p.y - p.r * 0.8);
          ctx.lineTo(p.x + p.r * 0.55, p.y - p.r * 0.8);
          ctx.lineTo(p.x + p.r * 0.42, p.y + p.r * 0.8);
          ctx.lineTo(p.x - p.r * 0.42, p.y + p.r * 0.8);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = `rgba(255,240,190,${0.8 * flick})`;
          ctx.fillRect(
            p.x - p.r * 0.2,
            p.y + p.r * 0.35,
            p.r * 0.4,
            p.r * 0.35,
          );
          break;
        }
        case "embers": {
          p.y += p.vy;
          p.x += p.vx + Math.sin(t * 2 + p.ph) * 0.4;
          if (p.y < -10) Object.assign(p, make(true));
          ctx.globalAlpha = p.a * (0.6 + Math.sin(t * 9 + p.ph) * 0.4);
          ctx.fillStyle = p.c;
          ctx.shadowColor = p.c;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          break;
        }
        case "motes": {
          p.y += p.vy;
          p.x += p.vx + Math.sin(t * 0.6 + p.ph) * 0.3;
          if (p.y < -10 || p.x > w + 10) Object.assign(p, make(true));
          ctx.globalAlpha = p.a * (0.6 + Math.sin(t * 2 + p.ph) * 0.4);
          ctx.fillStyle = p.c;
          ctx.shadowColor = p.c;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
          break;
        }
        case "stars": {
          const y = (((p.y - sy * p.vy) % h) + h) % h;
          ctx.globalAlpha = p.a * (0.55 + Math.sin(t * p.vr * 6 + p.ph) * 0.45);
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.arc(p.x, y, p.r, 0, Math.PI * 2);
          ctx.fill();
          if (p.r > 1.55) {
            ctx.globalAlpha *= 0.5;
            ctx.fillRect(p.x - p.r * 3, y - 0.3, p.r * 6, 0.6);
            ctx.fillRect(p.x - 0.3, y - p.r * 3, 0.6, p.r * 6);
          }
          break;
        }
      }
    }

    if (e.fireworks && --nextBoom <= 0) {
      boom();
      nextBoom = rnd(70, 150);
    }
    if (sparks.length) {
      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.975;
        s.vy = s.vy * 0.975 + 0.035;
        s.life! -= 1;
        ctx.globalAlpha = Math.max(0, s.life! / 80);
        ctx.fillStyle = s.c;
        ctx.shadowColor = s.c;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      sparks = sparks.filter((s) => s.life! > 0);
    }

    if (e.bats && --nextBat <= 0) {
      const left = Math.random() < 0.5;
      const n = 1 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++)
        bats.push({
          x: left ? -40 - i * 50 : w + 40 + i * 50,
          y: rnd(h * 0.1, h * 0.5) + i * 18,
          vx: (left ? 1 : -1) * rnd(2.2, 3.4),
          vy: 0,
          r: rnd(22, 34),
          rot: 0,
          vr: 0,
          a: 0.9,
          ph: Math.random() * 6,
          c: "",
        });
      nextBat = rnd(280, 520);
    }
    if (bats.length) {
      for (const b of bats) {
        b.x += b.vx;
        b.y += Math.sin(t * 6 + b.ph) * 1.2;
        ctx.save();
        ctx.globalAlpha = b.a;
        ctx.translate(b.x, b.y);
        ctx.scale(
          b.vx < 0 ? 1 : -1,
          0.6 + Math.abs(Math.sin(t * 14 + b.ph)) * 0.5,
        );
        ctx.drawImage(sprite("🦇"), -b.r / 2, -b.r / 2, b.r, b.r);
        ctx.restore();
      }
      bats = bats.filter((b) => b.x > -200 && b.x < w + 200);
    }

    if (e.shooting && --nextStreak <= 0) {
      streaks.push({
        x: rnd(w * 0.2, w),
        y: rnd(0, h * 0.4),
        vx: -rnd(9, 14),
        vy: rnd(3, 6),
        r: 1,
        rot: 0,
        vr: 0,
        a: 1,
        ph: 0,
        c: "#fff",
        life: 45,
      });
      nextStreak = rnd(160, 380);
    }
    if (streaks.length) {
      for (const s of streaks) {
        s.x += s.vx;
        s.y += s.vy;
        s.life! -= 1;
        const g = ctx.createLinearGradient(
          s.x,
          s.y,
          s.x - s.vx * 9,
          s.y - s.vy * 9,
        );
        g.addColorStop(0, "rgba(255,255,255,0.95)");
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.globalAlpha = Math.min(1, s.life! / 20);
        ctx.strokeStyle = g;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.vx * 9, s.y - s.vy * 9);
        ctx.stroke();
      }
      streaks = streaks.filter((s) => s.life! > 0);
    }

    if (rings.length) {
      ctx.strokeStyle = "#cfe3ff";
      ctx.lineWidth = 1;
      for (const r of rings) {
        r.r += 1.1;
        r.life! -= 1;
        ctx.globalAlpha = Math.max(0, r.life! / 18) * 0.6;
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, r.r * 1.6, r.r * 0.4, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      rings = rings.filter((r) => r.life! > 0);
    }

    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(tick);
  };

  const onVis = () => {
    cancelAnimationFrame(raf);
    if (!document.hidden && motionOk()) raf = requestAnimationFrame(tick);
  };
  size();
  if (motionOk()) raf = requestAnimationFrame(tick);
  else {
    tick();
    cancelAnimationFrame(raf);
  }
  window.addEventListener("resize", size);
  document.addEventListener("visibilitychange", onVis);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", size);
    document.removeEventListener("visibilitychange", onVis);
  };
}

export function useMainPage() {
  const { pathname } = useLocation();
  const p = pathname.replace(/\/+$/, "") || "/";
  return MAIN.has(p);
}

function Particles({ season, scale }: { season: Season; scale: number }) {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(
    () =>
      cv.current ? startEngine(cv.current, ENGINES[season], scale) : undefined,
    [season, scale],
  );
  return <canvas ref={cv} className="wx-snow" />;
}

function Extras({ season }: { season: Season }) {
  switch (season) {
    case "halloween":
      return (
        <>
          <div className="wx-moon" />
          <div className="wx-fog">
            <i />
            <i />
          </div>
        </>
      );
    case "summer":
      return (
        <>
          <div className="wx-sun">
            <i />
          </div>
          <div className="wx-heat" />
        </>
      );
    case "space":
      return (
        <>
          <div className="wx-nebula" />
          <div className="wx-planet">
            <i />
          </div>
          <div className="wx-moonlet" />
        </>
      );
    case "spring":
      return <div className="wx-rays" />;
    case "rain":
      return (
        <>
          <div className="wx-clouds">
            <i />
            <i />
            <i />
          </div>
          <div className="wx-mist" />
        </>
      );
    case "valentine":
    case "feli":
    case "aera":
    case "autumn":
    case "lunar":
    case "nye":
      return <div className="wx-glow" />;
    default:
      return null;
  }
}

export function Seasons() {
  const season = useSeason();
  const main = useMainPage();
  const { pathname } = useLocation();

  useEffect(() => {
    const root = document.documentElement;
    for (const c of [...root.classList])
      if (c.startsWith("season-")) root.classList.remove(c);
    if (season) {
      root.classList.remove("fx-invert");
      root.classList.add(`season-${season}`, "season-on");
      if (main) root.classList.add("season-main");
    }
  }, [season, main]);

  if (!season || pathname.replace(/\/+$/, "") === "/mom") return null;
  return (
    <>
      <ThemeFx season={season} main={main} />
      <div className="wx" aria-hidden="true">
        <div className="wx-back">
          <Extras season={season} />
        </div>
        <div className="wx-tint" />
        <div className="wx-lift" />
        <div className="wx-frost" />
        <Particles season={season} scale={main ? 1 : 0.4} />
        {season === "rain" && (
          <>
            <div className="wx-glass" />
            <div className="wx-flash" />
          </>
        )}
        {main && season !== "space" && (
          <div className="wx-lights">
            {Array.from({ length: 28 }, (_, i) => (
              <span
                key={i}
                style={{ animationDelay: `${(i * 0.37) % 2.4}s` }}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

const BURST: Record<Season, string[]> = {
  winter: ["❄", "☃", "🎁", "⭐", "❄"],
  halloween: ["🎃", "👻", "🦇", "🕷️", "🍬"],
  lunar: ["🧧", "🏮", "🍊", "🐉", "✨"],
  nye: ["🎉", "🎊", "✨", "🥂", "⭐"],
  valentine: ["💖", "💗", "💕", "💘", "🌹"],
  spring: ["🌸", "🌷", "🌼", "🦋", "🌱"],
  summer: ["☀️", "🍉", "🐚", "🌴", "🍦"],
  autumn: ["🍁", "🍂", "🌰", "🍄", "🍁"],
  space: ["⭐", "🪐", "✨", "🌙", "☄️"],
  rain: ["💧", "☔", "💧", "🌧", "💦"],
  feli: ["🎀", "💗", "🩷", "💕", "🍵", "✨"],
  aera: ["💜", "✨", "🫰", "🎶", "💜", "🎤"],
};

const MASCOT: Record<Season, { e: string; lines: string[] }> = {
  winter: {
    e: "⛄",
    lines: [
      "brrr, stay warm out there",
      "i've been very good this year",
      "carrot nose, no regrets",
    ],
  },
  halloween: {
    e: "👻",
    lines: [
      "boo! did i scare u?",
      "trick or treat?? 🍬",
      "i live in the dom now",
    ],
  },
  lunar: {
    e: "🐉",
    lines: [
      "新年快乐! 🧧",
      "red packets are mandatory",
      "year of the dragon energy",
    ],
  },
  nye: {
    e: "🥳",
    lines: [
      "3… 2… 1… 🎆",
      "new year, same bugs",
      "resolution: fewer tabs open",
    ],
  },
  valentine: {
    e: "💌",
    lines: ["u've got mail 💕", "roses are #ff0000", "be my valentine? 🥺"],
  },
  spring: {
    e: "🐝",
    lines: [
      "bzzz… smelling flowers",
      "pollen count: yes",
      "spring cleaning my repos 🌸",
    ],
  },
  summer: {
    e: "🦀",
    lines: ["slip slop slap!", "too hot to code ☀️", "beach > debugging"],
  },
  autumn: {
    e: "🦔",
    lines: [
      "crunchy leaf season 🍂",
      "pumpkin spice everything",
      "cosy mode: on",
    ],
  },
  space: {
    e: "👽",
    lines: [
      "take me to ur leader",
      "beep boop, nice site 🛸",
      "i come in peace ✌",
    ],
  },
  rain: {
    e: "🐸",
    lines: [
      "ribbit. perfect weather",
      "don't forget ur umbrella ☂️",
      "rain + lofi = peak",
    ],
  },
  feli: {
    e: "🐰",
    lines: [
      "hiii cutiee pie 🎀",
      "she's mine 💗",
      "love u feli 💗",
      "ur sweetie made this whole site pink",
      "heytea matcha yochi run? 🍵",
      "opera house trip soon?? 🎭",
      "my fav person in the whole world",
      "cutiee pie detected 🚨💗",
    ],
  },
  aera: {
    e: "🫰",
    lines: [
      "love u aera 💜",
      "borahae = i purple you 💜",
      "superrr cute alert 🚨",
      "sing me something 🎤🎶",
      "army + swiftie = aera",
      "trade friendship bracelets? 📿",
      "best singer i know 🎶",
    ],
  },
};

function ThemeFx({ season, main }: { season: Season; main: boolean }) {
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

type SceneItem = [string, number, number, number, string?, number?];

const SCENES: Record<Season, SceneItem[]> = {
  winter: [
    ["⛄", 8, 48, 5.5, "sway"],
    ["🎄", 26, 30, 4.2, "sway", 0.6],
    ["🎄", 0, 20, 3, "sway", 1.2],
    ["🎁", 20, 78, 2.4, "bob"],
    ["🦌", 36, 64, 3.2, "bob", 0.5],
    ["❄", 14, 8, 1.6, "spin"],
    ["⭐", 30, 4, 1.8, "twinkle"],
  ],
  halloween: [
    ["🏚️", 10, 26, 5.5, "bob"],
    ["👻", 32, 10, 3.6, "ghost"],
    ["🎃", 4, 72, 3, "glow"],
    ["🎃", 24, 80, 2.2, "glow", 0.7],
    ["🪦", 36, 70, 2.6],
    ["🪦", 16, 84, 1.8],
    ["🦇", 0, 6, 2, "flap"],
    ["🕯️", 30, 52, 1.6, "glow", 1.1],
  ],
  lunar: [
    ["🐉", 6, 40, 6, "sway"],
    ["🏮", 30, 2, 3, "swing"],
    ["🏮", 0, 4, 2.4, "swing", 0.7],
    ["🧧", 34, 66, 2.4, "bob"],
    ["🍊", 22, 82, 1.8, "bob", 0.5],
    ["🍊", 28, 84, 1.6, "bob", 1],
    ["🎆", 16, 12, 2.6, "twinkle"],
  ],
  nye: [
    ["🪩", 14, 8, 4.4, "spin"],
    ["🍾", 34, 52, 3.6, "pop"],
    ["🥂", 6, 66, 3.2, "bob"],
    ["🎆", 30, 6, 2.8, "twinkle"],
    ["🎇", 0, 30, 2.6, "twinkle", 0.8],
    ["🎉", 22, 74, 2.4, "bob", 0.5],
    ["🕛", 40, 24, 2, "sway"],
  ],
  valentine: [
    ["💝", 12, 30, 6, "beat"],
    ["🌹", 34, 62, 3, "sway"],
    ["🌹", 2, 70, 2.4, "sway", 0.6],
    ["🧸", 26, 72, 3.2, "bob"],
    ["💌", 36, 14, 2.4, "bob", 0.4],
    ["💘", 0, 8, 2.4, "beat", 0.7],
  ],
  spring: [
    ["🌳", 10, 14, 6.5, "sway"],
    ["🌷", 34, 76, 2.4, "sway", 0.3],
    ["🌷", 28, 80, 2, "sway", 0.9],
    ["🌼", 2, 78, 2.2, "spin"],
    ["🦋", 32, 22, 2.2, "flutter"],
    ["🦋", 0, 40, 1.8, "flutter", 1.4],
    ["🐝", 40, 46, 1.8, "buzz"],
  ],
  summer: [
    ["🏝️", 10, 34, 6.5, "bob"],
    ["🐬", 34, 54, 3, "jump"],
    ["🏄", 0, 64, 3, "bob", 0.6],
    ["🍉", 30, 82, 2, "bob", 0.3],
    ["🦀", 20, 86, 2, "crab"],
    ["🌞", 34, 4, 3.2, "spin"],
  ],
  autumn: [
    ["🍂", 12, 70, 5, "bob"],
    ["🍄", 34, 72, 2.6, "bob", 0.5],
    ["🦔", 2, 76, 3, "crab"],
    ["☕", 26, 40, 2.6, "bob", 0.3],
    ["🍁", 20, 6, 2.4, "fall"],
    ["🍁", 4, 14, 1.8, "fall", 2],
    ["🌰", 38, 30, 1.6, "spin"],
  ],
  space: [
    ["🚀", 14, 20, 5, "rocket"],
    ["🛸", 36, 8, 3, "ufo"],
    ["🌍", 0, 60, 4, "spin"],
    ["👨‍🚀", 30, 60, 3.4, "float"],
    ["🌠", 6, 2, 2.4, "twinkle"],
    ["☄️", 40, 46, 2, "fall"],
  ],
  rain: [
    ["☁️", 12, 6, 6, "drift"],
    ["🌧", 32, 18, 3.6, "drift", 1],
    ["☂️", 18, 52, 4.4, "sway"],
    ["🐸", 34, 76, 2.8, "bob"],
    ["🌈", 0, 34, 3.4, "twinkle"],
    ["💧", 26, 40, 1.4, "drip"],
    ["💧", 8, 46, 1.2, "drip", 0.8],
  ],
  feli: [
    ["OPERA", 2, 56, 3.2, "bob"],
    ["🎀", 12, 18, 5.5, "sway"],
    ["🍵", 34, 62, 3.2, "bob", 0.3],
    ["🧸", 26, 80, 2.6, "bob"],
    ["🧋", 36, 12, 2.6, "bob", 0.3],
    ["🌸", 24, 82, 2.2, "spin"],
    ["💗", 0, 8, 2.6, "beat"],
    ["🐰", 18, 70, 2.8, "jump"],
  ],
  aera: [
    ["💜", 12, 24, 6, "beat"],
    ["🎶", 0, 36, 2.4, "flutter", 0.8],
    ["🎤", 34, 54, 3.4, "sway"],
    ["🎸", 0, 62, 3.4, "sway", 0.6],
    ["🦋", 32, 10, 2.4, "flutter"],
    ["📿", 22, 80, 2.4, "bob"],
    ["✨", 2, 10, 2.2, "twinkle"],
    ["🫰", 26, 46, 2.4, "bob", 0.4],
  ],
};

export function HeroScene() {
  const season = useSeason();
  const main = useMainPage();
  if (!season || !main) return null;
  return (
    <div className={`th-scene th-scene-${season}`} aria-hidden="true">
      {SCENES[season].map(([e, x, y, s, a, d], i) => (
        <span
          key={i}
          className={`th-si${a ? ` a-${a}` : ""}`}
          style={{
            right: `${x}%`,
            top: `${y}%`,
            fontSize: `${s}rem`,
            animationDelay: `${d ?? 0}s, ${0.2 + i * 0.08}s`,
          }}
        >
          {e === "OPERA" ? <OperaHouse /> : e}
        </span>
      ))}
    </div>
  );
}

function OperaHouse() {
  return (
    <svg className="th-opera" viewBox="0 0 120 64" aria-hidden="true">
      <defs>
        <linearGradient id="sail" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ffc2de" />
        </linearGradient>
      </defs>
      <rect x="2" y="50" width="116" height="7" rx="2" fill="#c9789f" />
      <rect
        x="0"
        y="56"
        width="120"
        height="8"
        rx="2"
        fill="#8f3f68"
        opacity="0.8"
      />
      <g fill="url(#sail)" stroke="#e7a3c4" strokeWidth="0.8">
        <path d="M8 50 C12 30 22 18 34 12 C30 26 30 40 34 50 Z" />
        <path d="M26 50 C32 28 44 12 58 6 C52 24 52 40 56 50 Z" />
        <path d="M50 50 C56 30 68 18 80 14 C75 28 76 40 80 50 Z" />
        <path d="M74 50 C80 34 90 26 100 23 C96 33 97 42 100 50 Z" />
        <path d="M94 50 C98 40 106 34 114 33 C110 40 111 45 113 50 Z" />
      </g>
      <g stroke="#f3c3da" strokeWidth="0.5" fill="none" opacity="0.8">
        <path d="M14 48 C18 34 24 24 32 17" />
        <path d="M34 48 C40 30 48 18 56 11" />
        <path d="M58 48 C62 34 70 24 78 19" />
        <path d="M80 48 C84 38 90 31 98 28" />
      </g>
    </svg>
  );
}

function WinterHat() {
  return (
    <>
      <defs>
        <linearGradient id="hat-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7cc1ff" />
          <stop offset="0.55" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#1e3a8a" />
        </linearGradient>
        <radialGradient id="hat-fur" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d6e8ff" />
        </radialGradient>
      </defs>
      <path
        d="M10 46 C12 28 22 10 40 6 C52 3 62 10 64 22 C58 17 50 17 46 23 C42 29 44 39 48 46 Z"
        fill="url(#hat-body)"
      />
      <path
        d="M20 40 C24 26 32 14 44 10"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="63" cy="24" r="7" fill="url(#hat-fur)" />
      <rect x="3" y="42" width="52" height="14" rx="7" fill="url(#hat-fur)" />
    </>
  );
}

function WitchHat() {
  return (
    <>
      <defs>
        <linearGradient id="witch" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6b3fa0" />
          <stop offset="1" stopColor="#1b0b2e" />
        </linearGradient>
      </defs>
      <path
        d="M22 46 L34 14 C36 8 42 3 50 2 C46 6 44 10 45 16 L46 46 Z"
        fill="url(#witch)"
      />
      <ellipse cx="34" cy="48" rx="32" ry="8" fill="#241038" />
      <ellipse cx="34" cy="46.5" rx="31" ry="6" fill="#3a1b5c" />
      <path d="M24 38 L45 38 L45.6 44 L23 44 Z" fill="#ff8a2b" />
      <rect
        x="31"
        y="38.5"
        width="7"
        height="5"
        rx="1"
        fill="none"
        stroke="#ffd36b"
        strokeWidth="1.4"
      />
    </>
  );
}

function PartyHat() {
  return (
    <>
      <defs>
        <linearGradient id="party" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffd36b" />
          <stop offset="1" stopColor="#ff9f1c" />
        </linearGradient>
        <clipPath id="party-cone">
          <path d="M14 52 L36 6 L58 52 Z" />
        </clipPath>
      </defs>
      <path d="M14 52 L36 6 L58 52 Z" fill="url(#party)" />
      <g clipPath="url(#party-cone)" fill="#ff5fa8">
        <rect
          x="0"
          y="16"
          width="80"
          height="6"
          transform="rotate(-18 36 30)"
        />
        <rect
          x="0"
          y="30"
          width="80"
          height="6"
          transform="rotate(-18 36 30)"
        />
        <rect
          x="0"
          y="44"
          width="80"
          height="6"
          transform="rotate(-18 36 30)"
        />
      </g>
      <g fill="#7fd6ff">
        <circle cx="30" cy="40" r="2" />
        <circle cx="42" cy="28" r="2" />
        <circle cx="46" cy="44" r="2" />
      </g>
      <circle cx="36" cy="6" r="6" fill="#fff" />
      <path
        d="M30 2 L36 6 L42 1 M36 6 L35 -2"
        stroke="#ffd36b"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect
        x="12"
        y="50"
        width="48"
        height="5"
        rx="2.5"
        fill="#fff"
        opacity="0.9"
      />
    </>
  );
}

function SunHat() {
  return (
    <>
      <ellipse cx="36" cy="44" rx="35" ry="10" fill="#e8c27a" />
      <ellipse cx="36" cy="42" rx="33" ry="8" fill="#f3d699" />
      <path d="M18 42 C18 24 26 16 36 16 C46 16 54 24 54 42 Z" fill="#e9c47f" />
      <path d="M18 38 L54 38 L54 43 L18 43 Z" fill="#ff6b6b" />
      <path
        d="M50 40 C58 44 62 52 60 58"
        stroke="#ff6b6b"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <g stroke="#c99a4a" strokeWidth="0.8" opacity="0.6">
        <path d="M22 30 L50 30" />
        <path d="M20 35 L52 35" />
        <path d="M26 24 L46 24" />
      </g>
      <circle cx="26" cy="38" r="4" fill="#ffd1dc" />
      <circle cx="26" cy="38" r="1.6" fill="#ffd36b" />
    </>
  );
}

function Beanie() {
  return (
    <>
      <defs>
        <linearGradient id="beanie" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2702b" />
          <stop offset="1" stopColor="#9c3f12" />
        </linearGradient>
      </defs>
      <path
        d="M10 44 C10 22 22 10 36 10 C50 10 62 22 62 44 Z"
        fill="url(#beanie)"
      />
      <g stroke="rgba(0,0,0,0.18)" strokeWidth="2">
        <path d="M22 16 L22 44" />
        <path d="M30 11 L30 44" />
        <path d="M38 10 L38 44" />
        <path d="M46 12 L46 44" />
        <path d="M54 18 L54 44" />
      </g>
      <rect x="6" y="40" width="60" height="14" rx="5" fill="#f2c94c" />
      <g stroke="rgba(0,0,0,0.15)" strokeWidth="2">
        <path d="M14 41 L14 53" />
        <path d="M22 41 L22 53" />
        <path d="M30 41 L30 53" />
        <path d="M38 41 L38 53" />
        <path d="M46 41 L46 53" />
        <path d="M54 41 L54 53" />
        <path d="M62 41 L62 53" />
      </g>
      <circle cx="36" cy="8" r="8" fill="#f7e2b0" />
      <path d="M50 22 C54 18 58 18 60 20 C58 24 54 25 50 22 Z" fill="#c0392b" />
    </>
  );
}

const SVG_HATS: Partial<Record<Season, () => ReactElement>> = {
  winter: WinterHat,
  halloween: WitchHat,
  nye: PartyHat,
  summer: SunHat,
  autumn: Beanie,
};

const EMOJI_HATS: Partial<Record<Season, string>> = {
  lunar: "🏮",
  valentine: "💘",
  spring: "🌸🌼🌸",
  space: "🪐",
  rain: "☂️",
  feli: "🎀",
  aera: "👑",
};

export function SantaHat({ className = "" }: { className?: string }) {
  const season = useSeason();
  if (!season) return null;
  const Svg = SVG_HATS[season];
  if (Svg)
    return (
      <svg
        className={`santa-hat hat-${season} ${className}`}
        viewBox="0 0 72 60"
        aria-hidden="true"
      >
        <Svg />
      </svg>
    );
  const e = EMOJI_HATS[season];
  if (!e) return null;
  return (
    <span
      className={`santa-hat hat-emoji hat-${season} ${className}`}
      aria-hidden="true"
    >
      {e}
    </span>
  );
}

export function Baubles() {
  const season = useSeason();
  const main = useMainPage();
  if (!season || !main) return null;
  const items = HANG[season];
  return (
    <div className={`wx-baubles wx-baubles-${season}`} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className={`wx-bauble b${i}${items ? " emoji" : ""}`}>
          <i>{items?.[i]}</i>
        </span>
      ))}
    </div>
  );
}
