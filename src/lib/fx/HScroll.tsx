import { useEffect, useRef } from "react";
import { reduced } from "./utils";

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
