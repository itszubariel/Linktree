import Lenis from "lenis";
import { useEffect } from "react";
import { setLenis } from "../scroll";
import { reduced } from "./utils";

const locked = () =>
  [document.documentElement, document.body].some(
    (el) => getComputedStyle(el).overflowY === "hidden",
  );

export function SmoothScroll() {
  useEffect(() => {
    if (reduced()) return;
    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 0.9,
      naiveDimensions: true,
      allowNestedScroll: "smooth",
      stopInertiaOnNavigate: true,
      virtualScroll: () => !locked(),
    });
    setLenis(lenis);
    let raf = 0;
    const tick = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      setLenis(null);
      lenis.destroy();
    };
  }, []);
  return null;
}
