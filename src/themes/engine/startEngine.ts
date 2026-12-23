import { motionOk, pick, rnd } from "../utils";
import { shapeSprite, sprite } from "./sprites";
import type { Shape } from "./sprites";
import type { Engine, P } from "./types";

export function startEngine(cv: HTMLCanvasElement, e: Engine, scale: number) {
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
        if (e.shapes) {
          const [s, c] = pick(e.shapes);
          p.g = s;
          p.c = c;
          p.r = s === "sparkle" ? rnd(8, 16) : rnd(12, 28);
          p.a = rnd(0.8, 1);
        } else p.g = pick(e.glyphs ?? ["💗", "💖", "💕", "🤍", "💘"]);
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
    const nw = window.innerWidth;
    const nh = window.innerHeight;
    const widthChanged = nw !== w;
    if (!widthChanged && nh <= h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = nw;
    h = widthChanged ? nh : Math.max(h, nh);
    cv.width = w * dpr;
    cv.height = h * dpr;
    cv.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!widthChanged) return;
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
          if (e.shapes) {
            const s = p.g as Shape;
            const beat =
              s === "heart"
                ? 1 + Math.max(0, Math.sin(t * 5 + p.ph)) ** 8 * 0.18
                : s === "sparkle"
                  ? 0.6 + Math.abs(Math.sin(t * 2.4 + p.ph)) * 0.55
                  : 1;
            const size = p.r * 1.9 * beat;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(
              s === "sparkle"
                ? t * 0.8 + p.ph
                : Math.sin(t * 1.1 + p.ph) * 0.28,
            );
            ctx.drawImage(
              shapeSprite(s, p.c),
              -size / 2,
              -size / 2,
              size,
              size,
            );
            ctx.restore();
          } else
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
