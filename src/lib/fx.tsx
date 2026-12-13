import { themeDef, useSeason } from "./season";
import { useEffect, useRef, useState } from "react";
import { IS_WIKI_HOST } from "../pages/wikis/wikiContent";
import { IS_MOM_HOST } from "./host";
import { useLocation } from "react-router-dom";

const SPOT = ".card, .project-card, .glass-card, .info-card, .pf-tl-card";
const MAGNET = ".btn, .nav-cta, .social-tile, .pf-social, .fx-magnet";
const REVEAL =
  ".section-head, .pf-tl-item, .info-card, .code-block, .snippet-nav, .page-hero-sub, .wikimd h2, .wikimd figure, .wikimd blockquote";
const SCRAMBLE_HOST =
  ".card, .idx-row, .web-tile, .sn-card, .wk-row, .ct-social, .nav-desktop a";
const SCRAMBLE_TARGET = ".card-path, [data-scramble]";
const SCRAMBLE_CHARS = "abcdefghijklmnopqrstuvwxyz/_-~<>*#01";
const BOOT_KEY = "zub-booted";

const reduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(pointer: fine)").matches;

function scramble(el: HTMLElement) {
  if (el.dataset.scrambling) return;
  const original = el.dataset.text ?? el.textContent ?? "";
  el.dataset.text = original;
  el.dataset.scrambling = "1";
  let frame = 0;
  const total = 16;
  const tick = () => {
    frame++;
    const done = Math.floor((frame / total) * original.length);
    el.textContent = original
      .split("")
      .map((ch, i) =>
        i < done || ch === " "
          ? ch
          : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)],
      )
      .join("");
    if (frame < total) requestAnimationFrame(tick);
    else {
      el.textContent = original;
      delete el.dataset.scrambling;
    }
  };
  requestAnimationFrame(tick);
}

function pathLabel(pathname: string) {
  if (IS_MOM_HOST) return "~/mom";
  return pathname === "/" ? "~/home" : `~${pathname}`;
}

function burst(x: number, y: number) {
  const wrap = document.createElement("div");
  wrap.className = "fx-burst";
  wrap.style.left = `${x}px`;
  wrap.style.top = `${y}px`;
  for (let i = 0; i < 10; i++) {
    const s = document.createElement("i");
    s.style.setProperty("--a", `${i * 36 + Math.random() * 14}deg`);
    s.style.setProperty("--d", `${26 + Math.random() * 22}px`);
    wrap.appendChild(s);
  }
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 700);
}

const BOOT_LINES = [
  "init zubs.me",
  "mount /home/zub",
  "load bots, apps, tools",
  "compile vibes",
  "ready",
];

function Boot({ onDone }: { onDone: () => void }) {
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

export function Fx() {
  const { pathname } = useLocation();
  const barRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const prevPath = useRef(pathname);

  const [booting, setBooting] = useState(
    () => !reduced() && !sessionStorage.getItem(BOOT_KEY),
  );

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("fx-booting", booting);
    if (!booting) sessionStorage.setItem(BOOT_KEY, "1");
  }, [booting]);

  useEffect(() => {
    const root = document.documentElement;
    const noMotion = reduced();
    const fine = finePointer();
    const animated = fine && !noMotion;
    if (animated) root.classList.add("fx-cursor");

    let mx = -1000,
      my = -1000,
      bx = -1000,
      by = -1000,
      px = -1000,
      py = -1000,
      pr = 0;
    let target: Element | null = null;
    let dirty = false;
    let raf = 0;
    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;

    type Char = { el: HTMLElement; x: number; y: number; moved: boolean };
    let repelBox: HTMLElement | null = null;
    let repelChars: Char[] = [];
    const pageOffset = (el: HTMLElement) => {
      let x = 0,
        y = 0;
      let n: HTMLElement | null = el;
      while (n) {
        x += n.offsetLeft;
        y += n.offsetTop;
        n = n.offsetParent as HTMLElement | null;
      }
      return { x, y };
    };
    const measureRepel = (box: HTMLElement) => {
      repelBox = box;
      const b = pageOffset(box);
      repelChars = Array.from(
        box.querySelectorAll<HTMLElement>(".fx-char"),
      ).map((el) => {
        const o = pageOffset(el);
        return {
          el,
          x: o.x - b.x + el.offsetWidth / 2,
          y: o.y - b.y + el.offsetHeight / 2,
          moved: false,
        };
      });
    };
    const onResize = () => {
      repelBox = null;
    };

    const frame = () => {
      raf = 0;
      if (dirty && target) {
        dirty = false;
        const t = target;

        const spot = t.closest<HTMLElement>(SPOT);
        const spotRect = spot?.getBoundingClientRect();
        const m = animated ? t.closest<HTMLElement>(MAGNET) : null;
        const mRect = m?.getBoundingClientRect();
        const tl = animated ? t.closest<HTMLElement>("[data-tilt]") : null;
        const tlRect = tl?.getBoundingClientRect();
        const box = animated
          ? document.querySelector<HTMLElement>(".fx-repel")
          : null;
        if (box && box !== repelBox) measureRepel(box);
        if (!box) repelBox = null;
        const boxRect = box?.getBoundingClientRect();
        const big = t.closest("[data-cursor='big'], .fx-repel");
        const interactive = t.closest("a, button, input, textarea, select");
        const pv = animated ? t.closest<HTMLElement>("[data-preview]") : null;

        if (spot && spotRect) {
          spot.style.setProperty("--mx", `${mx - spotRect.left}px`);
          spot.style.setProperty("--my", `${my - spotRect.top}px`);
        }
        ballRef.current?.classList.toggle("hover", !!interactive && !big);
        ballRef.current?.classList.toggle("big", !!big);

        if (magnet && magnet !== m) magnet.style.translate = "";
        magnet = m;
        if (m && mRect) {
          const dx = mx - (mRect.left + mRect.width / 2);
          const dy = my - (mRect.top + mRect.height / 2);
          m.style.translate = `${dx * 0.25}px ${dy * 0.35}px`;
        }

        if (tilt && tilt !== tl) tilt.style.transform = "";
        tilt = tl;
        if (tl && tlRect) {
          const rx = (mx - tlRect.left) / tlRect.width - 0.5;
          const ry = (my - tlRect.top) / tlRect.height - 0.5;
          tl.style.transform = `perspective(900px) rotateY(${rx * 14}deg) rotateX(${-ry * 14}deg)`;
        }

        if (boxRect) {
          const R = 160;
          for (const c of repelChars) {
            const dx = boxRect.left + c.x - mx;
            const dy = boxRect.top + c.y - my;
            const dist = Math.hypot(dx, dy) || 1;
            if (dist < R) {
              const f = (1 - dist / R) ** 2;
              c.el.style.translate = `${(dx / dist) * f * 38}px ${(dy / dist) * f * 38}px`;
              c.el.style.rotate = `${(dx / R) * f * 25}deg`;
              c.moved = true;
            } else if (c.moved) {
              c.el.style.translate = "";
              c.el.style.rotate = "";
              c.moved = false;
            }
          }
        }

        const pbox = previewRef.current;
        if (pbox) {
          if (pv) {
            const img = pbox.querySelector("img");
            const src = pv.dataset.preview!;
            if (img && img.getAttribute("src") !== src)
              img.setAttribute("src", src);
            pbox.classList.add("on");
          } else pbox.classList.remove("on");
        }
      }

      if (animated) {
        bx += (mx - bx) * 0.2;
        by += (my - by) * 0.2;
        const vx = mx - px;
        px += vx * 0.12;
        py += (my - py) * 0.12;
        pr += (Math.max(-14, Math.min(14, vx * 0.12)) - pr) * 0.15;
        if (ballRef.current)
          ballRef.current.style.transform = `translate3d(${bx}px, ${by}px, 0) translate(-50%, -50%)`;
        if (previewRef.current)
          previewRef.current.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) rotate(${pr}deg)`;
        const moving =
          Math.abs(mx - bx) + Math.abs(my - by) > 0.2 ||
          Math.abs(mx - px) + Math.abs(my - py) > 0.2 ||
          Math.abs(pr) > 0.05;
        if (moving) raf = requestAnimationFrame(frame);
      }
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && !root.classList.contains("fx-moved"))
        root.classList.add("fx-moved");
      mx = e.clientX;
      my = e.clientY;
      target = e.target as Element;
      dirty = true;
      kick();
    };

    const onOver = (e: PointerEvent) => {
      if (noMotion) return;
      const host = (e.target as Element)?.closest?.<HTMLElement>(SCRAMBLE_HOST);
      if (!host || host.contains(e.relatedTarget as Node)) return;
      if (host.matches(".nav-desktop a")) scramble(host);
      else
        host
          .querySelectorAll<HTMLElement>(SCRAMBLE_TARGET)
          .forEach((el) => scramble(el));
    };

    const onDown = (e: PointerEvent) => {
      if (noMotion || e.button !== 0) return;
      burst(e.clientX, e.clientY);
      ballRef.current?.classList.add("press");
    };
    const onUp = () => ballRef.current?.classList.remove("press");

    const onLeave = () => {
      if (magnet) magnet.style.translate = "";
      if (tilt) tilt.style.transform = "";
      magnet = tilt = null;
      for (const c of repelChars) {
        c.el.style.translate = "";
        c.el.style.rotate = "";
        c.moved = false;
      }
      previewRef.current?.classList.remove("on");
      root.classList.remove("fx-moved");
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      root.classList.remove("fx-cursor", "fx-moved");
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    let last = window.scrollY;
    let skew = 0;
    let lastScrollVar = -1;
    const root = document.documentElement;
    const noMotion = reduced();
    const update = () => {
      const y = window.scrollY;
      const max = root.scrollHeight - window.innerHeight;
      if (barRef.current)
        barRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      const v = y - last;
      last = y;
      if (y < 200 || v < -3) root.classList.remove("fx-nav-hide");
      else if (v > 3) root.classList.add("fx-nav-hide");
      if (!noMotion) {
        const sv = Math.min(y, 1600);
        if (sv !== lastScrollVar) {
          lastScrollVar = sv;
          document
            .querySelectorAll<HTMLElement>(".hx-title, .pfx-title")
            .forEach((el) => el.style.setProperty("--scroll", `${sv}`));
        }
        const prev = skew;
        skew += (Math.max(-8, Math.min(8, v * 0.15)) - skew) * 0.15;
        if (Math.abs(skew) < 0.01) skew = 0;
        if (skew !== prev)
          document
            .querySelectorAll<HTMLElement>(".fx-cross, .hs-track")
            .forEach((el) =>
              el.style.setProperty("--skew", `${skew.toFixed(2)}deg`),
            );
      }
      raf = skew !== 0 ? requestAnimationFrame(update) : 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  const pathRef = useRef(pathname);
  pathRef.current = pathname;
  useEffect(() => {
    let saved = document.title;
    const onVis = () => {
      if (document.hidden) {
        if (IS_WIKI_HOST || IS_MOM_HOST || pathRef.current !== "/") return;
        saved = document.title;
        document.title = "come back :(";
      } else if (document.title === "come back :(") {
        document.title = saved;
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    const scan = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
        if (
          !el.classList.contains("rise") &&
          !el.classList.contains("fx-reveal")
        )
          el.classList.add("fx-reveal");
      });
      root
        .querySelectorAll<HTMLElement>(".rise:not(.in), .fx-reveal:not(.in)")
        .forEach((el) => io.observe(el));
    };
    scan(document);
    const mo = new MutationObserver((muts) => {
      for (const m of muts)
        m.addedNodes.forEach((n) => {
          if (n instanceof HTMLElement) {
            if (n.matches(".rise, .fx-reveal, " + REVEAL))
              scan(n.parentElement ?? document);
            else scan(n);
          }
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  const [loadLabel] = useState(() => pathLabel(pathname));
  const [curtainOnLoad] = useState(() => !booting && !reduced());

  useEffect(() => {
    if (curtainOnLoad) {
      const page = document.querySelector<HTMLElement>(".fx-page");
      page?.classList.add("fx-enter");
    }
  }, []);

  useEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    if (reduced()) return;
    const w = wipeRef.current;
    const page = document.querySelector<HTMLElement>(".fx-page");
    if (w) {
      const label = w.querySelector<HTMLElement>(".fx-wipe-label");
      if (label) label.textContent = pathLabel(pathname);
      w.classList.remove("go");
      void w.offsetWidth;
      w.classList.add("go");
    }
    if (page) {
      page.classList.remove("fx-enter");
      void page.offsetWidth;
      page.classList.add("fx-enter");
    }
  }, [pathname]);

  return (
    <>
      {booting && <Boot onDone={() => setBooting(false)} />}
      <div
        className={`fx-wipe${curtainOnLoad ? " go" : ""}`}
        ref={wipeRef}
        aria-hidden="true"
      >
        <span className="fx-wipe-label mono">{loadLabel}</span>
      </div>
      <div className="fx-progress" ref={barRef} aria-hidden="true" />
      <div className="fx-grain" aria-hidden="true" />
      <div className="fx-preview" ref={previewRef} aria-hidden="true">
        <img alt="" />
      </div>
      <div className="fx-ball" ref={ballRef} aria-hidden="true" />
    </>
  );
}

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

export function Marquee({
  items,
  reverse = false,
  className = "",
  icons,
}: {
  items: string[];
  reverse?: boolean;
  className?: string;
  icons?: Record<string, string>;
}) {
  const def = themeDef(useSeason());
  const love = def?.marquee;
  const list = love
    ? items.flatMap((t, i) => [t, love[i % love.length]])
    : items;
  const row = (hidden: boolean) => (
    <div className="fx-marquee-row" aria-hidden={hidden || undefined}>
      {list.map((t, i) => (
        <span key={i} className="fx-marquee-item">
          {icons?.[t] && <i className={`${icons[t]} fx-marquee-icon`} />}
          {t}
          <i className="fx-marquee-star">{star}</i>
        </span>
      ))}
    </div>
  );
  const star = def?.star ?? "✦";
  return (
    <div
      className={`fx-marquee ${reverse ? "rev" : ""} ${className}`}
      aria-label={items.join(", ")}
    >
      <div className="fx-marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

export function SpinBadge({
  text,
  onClick,
  icon = "fa-arrow-down",
  label = "Scroll down",
}: {
  text: string;
  onClick?: () => void;
  icon?: string;
  label?: string;
}) {
  const chars = text.split("");
  return (
    <button className="fx-spin fx-magnet" onClick={onClick} aria-label={label}>
      <span className="fx-spin-ring" aria-hidden="true">
        {chars.map((c, i) => (
          <span
            key={i}
            style={{ transform: `rotate(${(360 / chars.length) * i}deg)` }}
          >
            {c}
          </span>
        ))}
      </span>
      <i className={`fa-solid ${icon}`} />
    </button>
  );
}

export function LocalTime() {
  const fmt = () =>
    new Date().toLocaleTimeString("en-AU", {
      timeZone: "Australia/Sydney",
      hour: "numeric",
      minute: "2-digit",
    });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15_000);
    return () => clearInterval(id);
  }, []);
  return <>{t}</>;
}

export function HScroll({
  head,
  children,
}: {
  head?: React.ReactNode;
  children: React.ReactNode;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const o = outer.current;
    const t = track.current;
    if (!o || !t) return;
    const mq = window.matchMedia("(min-width: 900px)");
    const on = () => mq.matches && !reduced();
    let raf = 0;

    const position = () => {
      raf = 0;
      if (!on()) return;
      const dist = t.scrollWidth - window.innerWidth;
      const span = o.offsetHeight - window.innerHeight;
      const p =
        span > 0
          ? Math.min(1, Math.max(0, -o.getBoundingClientRect().top / span))
          : 0;
      t.style.transform = `translate3d(${-p * Math.max(0, dist)}px, 0, 0)`;
      o.style.setProperty("--p", p.toFixed(4));
    };
    const size = () => {
      if (!on()) {
        o.style.height = "";
        t.style.transform = "";
        o.classList.remove("hs-on");
        return;
      }
      o.classList.add("hs-on");
      const dist = Math.max(0, t.scrollWidth - window.innerWidth);
      o.style.height = `${dist + window.innerHeight}px`;
      position();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(position);
    };

    size();
    const ro = new ResizeObserver(size);
    ro.observe(t);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", size);
    mq.addEventListener("change", size);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", size);
      mq.removeEventListener("change", size);
    };
  }, []);

  return (
    <div ref={outer} className="hs">
      <div className="hs-sticky">
        {head}
        <div ref={track} className="hs-track">
          {children}
        </div>
        <div className="hs-bar" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
