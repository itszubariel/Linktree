import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { IS_WIKI_HOST } from "../../pages/wikis/wikiContent";
import { IS_MOM_HOST } from "../host";
import {
  BOOT_KEY,
  MAGNET,
  REVEAL,
  SCRAMBLE_HOST,
  SCRAMBLE_TARGET,
  SPOT,
} from "./constants";
import { burst, finePointer, pathLabel, reduced, scramble } from "./utils";
import { Boot } from "./Boot";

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
