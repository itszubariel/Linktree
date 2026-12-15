import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const TARGETS = ".hx, .bh, .footer";

export function OffscreenPause() {
  const { pathname } = useLocation();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          e.target.classList.toggle("fx-off", !e.isIntersecting);
      },
      { rootMargin: "120px 0px" },
    );
    const watched = new Set<Element>();
    const scan = () => {
      document.querySelectorAll(TARGETS).forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        io.observe(el);
      });
    };
    scan();
    const late = window.setTimeout(scan, 800);
    return () => {
      window.clearTimeout(late);
      io.disconnect();
      watched.forEach((el) => el.classList.remove("fx-off"));
    };
  }, [pathname]);

  return null;
}
